"""
Schemas de autenticación y autorización
"""
from pydantic import BaseModel, EmailStr
from typing import Optional
import uuid

class LoginRequest(BaseModel):
    """Schema para petición de login"""
    email: EmailStr
    password: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "email": "usuario@ejemplo.com",
                "password": "MiPassword123"
            }
        }

class LoginResponse(BaseModel):
    """Schema para respuesta de login exitoso"""
    access_token: str
    token_type: str = "bearer"
    user: dict
    
    class Config:
        json_schema_extra = {
            "example": {
                "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "token_type": "bearer",
                "user": {
                    "id": "123e4567-e89b-12d3-a456-426614174000",
                    "full_name": "Juan Pérez",
                    "email": "juan@ejemplo.com",
                    "role": "inquilino"
                }
            }
        }

class TokenData(BaseModel):
    """Schema para datos contenidos en el token"""
    user_id: str
    email: str
    role: str

class UserInfo(BaseModel):
    """Schema para información del usuario autenticado"""
    id: uuid.UUID
    full_name: str
    email: EmailStr
    role: str
    phone: Optional[str] = None
    
    class Config:
        from_attributes = True
