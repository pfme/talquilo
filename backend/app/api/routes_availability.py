from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, date, timedelta
from typing import List, Optional
from app.core.database import get_db
from pydantic import BaseModel

router = APIRouter(prefix="/api/availability", tags=["availability"])

class DateRange(BaseModel):
    start: date
    end: date

class AvailabilityResponse(BaseModel):
    date: str
    available: bool
    reason: Optional[str] = None

@router.get("/{property_id}/calendar")
async def get_availability_calendar(
    property_id: str,
    start_date: str,
    end_date: str,
    db: Session = Depends(get_db)
):
    """
    Obtener calendario de disponibilidad para una propiedad
    """
    try:
        start = datetime.fromisoformat(start_date).date()
        end = datetime.fromisoformat(end_date).date()
    except ValueError:
        raise HTTPException(status_code=400, detail="Formato de fecha inválido")
    
    # Por ahora, todas las fechas disponibles (mock)
    # TODO: Integrar con tabla de bookings
    calendar = []
    current = start
    
    while current <= end:
        calendar.append({
            "date": current.isoformat(),
            "available": True,
            "reason": None
        })
        current += timedelta(days=1)
    
    return calendar

@router.post("/{property_id}/block")
async def block_dates(
    property_id: str,
    date_range: DateRange,
    db: Session = Depends(get_db)
):
    """
    Bloquear fechas para una propiedad
    """
    # TODO: Implementar bloqueo en BD
    return {"message": "Fechas bloqueadas", "property_id": property_id}
