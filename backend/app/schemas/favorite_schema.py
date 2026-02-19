from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Optional

class FavoriteBase(BaseModel):
    property_id: UUID

class FavoriteCreate(FavoriteBase):
    pass

class FavoriteResponse(BaseModel):
    id: UUID
    user_id: UUID
    property_id: UUID
    created_at: datetime
    
    class Config:
        from_attributes = True

class FavoriteWithProperty(BaseModel):
    id: UUID
    property_id: UUID
    created_at: datetime
    property: dict  # Info básica de la propiedad
    
    class Config:
        from_attributes = True
