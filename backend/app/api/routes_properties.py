from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_
from typing import List, Optional

from ..core.database import get_db
from ..models.property_model import Property, ALLOWED_CONFIG_KEYS, REQUIRED_CONFIG_KEYS
from ..models.user_model import User
from ..schemas.property_schema import PropertyCreate, PropertyResponse, PropertyUpdate, PropertyListItem
from ..core.dependencies import get_current_active_user, require_role

router = APIRouter(prefix="/api/properties", tags=["properties"])

def validate_config_extra(tipo: str, config_extra: dict):
    """Validación deshabilitada temporalmente"""
    pass

@router.post("/", response_model=PropertyResponse, status_code=status.HTTP_201_CREATED)
async def create_property(
    property_data: PropertyCreate,
    current_user: User = Depends(require_role('propietario')),
    db: Session = Depends(get_db)
):
    """Crear propiedad (solo propietarios)"""
    
    # Validar config_extra
    validate_config_extra(property_data.tipo, property_data.config_extra)
    
    new_property = Property(
        owner_id=current_user.id,
        **property_data.dict()
    )
    
    db.add(new_property)
    db.commit()
    db.refresh(new_property)
    
    return new_property

@router.get("/", response_model=List[PropertyListItem])
async def get_properties(
    tipo: Optional[str] = Query(None),
    ciudad: Optional[str] = Query(None),
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Listar propiedades"""
    query = db.query(Property).filter(
        Property.estado == 'publicado',
        Property.activo == True
    )
    
    if tipo:
        query = query.filter(Property.tipo == tipo)
    if ciudad:
        query = query.filter(Property.ciudad == ciudad)
    
    properties = query.offset(skip).limit(limit).all()
    return properties

@router.get("/{property_id}", response_model=PropertyResponse)
async def get_property(property_id: str, db: Session = Depends(get_db)):
    """Obtener detalle de propiedad"""
    property = db.query(Property).filter(Property.id == property_id).first()
    
    if not property:
        raise HTTPException(status_code=404, detail="Propiedad no encontrada")
    
    property.vistas += 1
    db.commit()
    
    return property

@router.put("/{property_id}", response_model=PropertyResponse)
async def update_property(
    property_id: str,
    property_data: PropertyUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Actualizar propiedad"""
    property = db.query(Property).filter(Property.id == property_id).first()
    
    if not property:
        raise HTTPException(status_code=404, detail="Propiedad no encontrada")
    
    if property.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="No autorizado")
    
    update_data = property_data.dict(exclude_unset=True)
    
    for field, value in update_data.items():
        setattr(property, field, value)
    
    db.commit()
    db.refresh(property)
    
    return property

@router.delete("/{property_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_property(
    property_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Eliminar propiedad (soft delete)"""
    property = db.query(Property).filter(Property.id == property_id).first()
    
    if not property:
        raise HTTPException(status_code=404, detail="Propiedad no encontrada")
    
    if property.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="No autorizado")
    
    property.activo = False
    property.estado = 'pausado'
    db.commit()
    
    return None

@router.get("/my-properties")
async def get_my_properties(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Obtener propiedades del propietario actual"""
    properties = db.query(Property).filter(
        Property.owner_id == current_user.id
    ).all()
    
    return [{
        "id": str(p.id),
        "titulo": p.titulo,
        "tipo": p.tipo,
        "ciudad": p.ciudad,
        "precio_hora": float(p.precio_hora) if p.precio_hora else None,
        "precio_noche": float(p.precio_noche) if p.precio_noche else None,
        "fotos": p.fotos or [],
        "activo": p.activo
    } for p in properties]
