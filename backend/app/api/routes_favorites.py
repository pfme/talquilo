from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from ..core.database import get_db
from ..core.security import get_current_user
from ..models.user_model import User
from ..models.favorite_model import Favorite
from ..models.property_model import Property
from ..schemas.favorite_schema import FavoriteCreate, FavoriteResponse

router = APIRouter(prefix="/api/favorites", tags=["Favoritos"])

@router.get("/", response_model=List[dict])
async def get_my_favorites(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Obtener favoritos del usuario actual"""
    favorites = db.query(Favorite).filter(
        Favorite.user_id == current_user.id
    ).all()
    
    result = []
    for fav in favorites:
        property = db.query(Property).filter(Property.id == fav.property_id).first()
        if property:
            result.append({
                "id": str(fav.id),
                "property_id": str(fav.property_id),
                "created_at": fav.created_at.isoformat(),
                "property": {
                    "id": str(property.id),
                    "titulo": property.titulo,
                    "tipo": property.tipo,
                    "ciudad": property.ciudad,
                    "precio_hora": float(property.precio_hora) if property.precio_hora else None,
                    "precio_noche": float(property.precio_noche) if property.precio_noche else None,
                    "fotos": property.fotos or []
                }
            })
    
    return result

@router.post("/{property_id}", status_code=status.HTTP_201_CREATED)
async def add_favorite(
    property_id: UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Agregar propiedad a favoritos"""
    # Verificar que la propiedad existe
    property = db.query(Property).filter(Property.id == property_id).first()
    if not property:
        raise HTTPException(status_code=404, detail="Propiedad no encontrada")
    
    # Verificar si ya existe en favoritos
    existing = db.query(Favorite).filter(
        Favorite.user_id == current_user.id,
        Favorite.property_id == property_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Ya está en favoritos")
    
    # Crear favorito
    favorite = Favorite(
        user_id=current_user.id,
        property_id=property_id
    )
    
    db.add(favorite)
    db.commit()
    db.refresh(favorite)
    
    return {"message": "Agregado a favoritos", "id": str(favorite.id)}

@router.delete("/{property_id}", status_code=status.HTTP_200_OK)
async def remove_favorite(
    property_id: UUID,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Eliminar propiedad de favoritos"""
    favorite = db.query(Favorite).filter(
        Favorite.user_id == current_user.id,
        Favorite.property_id == property_id
    ).first()
    
    if not favorite:
        raise HTTPException(status_code=404, detail="No está en favoritos")
    
    db.delete(favorite)
    db.commit()
    
    return {"message": "Eliminado de favoritos"}
