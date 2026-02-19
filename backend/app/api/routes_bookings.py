from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.booking_model import Booking
from app.models.property_model import Property
from app.models.user_model import User
from app.schemas.booking_schema import BookingCreate, BookingResponse, BookingUpdate
from app.core.dependencies import get_current_active_user

router = APIRouter(prefix="/api/bookings", tags=["bookings"])

@router.post("/", response_model=BookingResponse)
async def create_booking(
    booking: BookingCreate, 
    current_user: User = Depends(get_current_active_user), 
    db: Session = Depends(get_db)
):
    # 1. Verificar propiedad
    property = db.query(Property).filter(Property.id == booking.property_id).first()
    if not property:
        raise HTTPException(status_code=404, detail="Propiedad no encontrada")
        
    # 2. Verificar disponibilidad (Básico: solapamiento de fechas)
    existing_booking = db.query(Booking).filter(
        Booking.property_id == booking.property_id,
        Booking.status != "cancelled",
        Booking.end_date > booking.start_date,
        Booking.start_date < booking.end_date
    ).first()
    
    if existing_booking:
        raise HTTPException(status_code=400, detail="La propiedad no está disponible en estas fechas")

    # 3. Calcular precio total
    duration = booking.end_date - booking.start_date
    days = duration.days
    hours = duration.seconds / 3600
    
    total_price = 0
    if property.precio_dia:
        total_price = days * property.precio_dia
    elif property.precio_mes:
         total_price = (days / 30) * property.precio_mes
    elif property.precio_hora:
        total_price = (days * 24 + hours) * property.precio_hora
    else:
        total_price = 0 # Default

    new_booking = Booking(
        property_id=booking.property_id,
        user_id=current_user.id,
        start_date=booking.start_date,
        end_date=booking.end_date,
        total_price=total_price,
        status="pending"
    )
    
    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)
    return new_booking

@router.get("/my-bookings", response_model=List[BookingResponse])
async def get_my_bookings(
    current_user: User = Depends(get_current_active_user), 
    db: Session = Depends(get_db)
):
    return db.query(Booking).filter(Booking.user_id == current_user.id).all()

@router.get("/owner/requests", response_model=List[BookingResponse])
async def get_owner_requests(
    current_user: User = Depends(get_current_active_user), 
    db: Session = Depends(get_db)
):
    # Obtener reservas de las propiedades del usuario
    return db.query(Booking).join(Property).filter(Property.owner_id == current_user.id).all()
    
@router.put("/{booking_id}/status", response_model=BookingResponse)
async def update_booking_status(
    booking_id: int,
    status_update: BookingUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")
        
    # Verificar que sea el dueño de la propiedad
    prop = db.query(Property).filter(Property.id == booking.property_id).first()
    if prop.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="No tienes permiso para modificar esta reserva")
        
    booking.status = status_update.status
    db.commit()
    db.refresh(booking)
    return booking
