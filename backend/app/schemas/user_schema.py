from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List, Union
from datetime import datetime
from uuid import UUID

class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    full_name: str = Field(min_length=2)
    phone: Optional[str] = None
    role: str = Field(default='inquilino')

class UserResponse(BaseModel):
    model_config = ConfigDict(
        from_attributes=True,
        json_encoders={UUID: str}
    )
    
    id: Union[str, UUID]  # Aceptar ambos tipos
    email: str
    full_name: str
    phone: Optional[str]
    roles: List[str]
    is_owner: bool
    owner_verified: bool
    verified: bool
    active: bool
    created_at: datetime
    
    def model_dump(self, **kwargs):
        """Override para convertir UUID a string al serializar"""
        data = super().model_dump(**kwargs)
        if isinstance(data.get('id'), UUID):
            data['id'] = str(data['id'])
        return data
    
    def model_dump_json(self, **kwargs):
        """Override para JSON"""
        data = self.model_dump(**kwargs)
        import json
        return json.dumps(data, default=str)
