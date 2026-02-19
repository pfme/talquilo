from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.schemas.property_schema import PropertyResponse
from app.schemas.user_schema import UserResponse

class BookingBase(BaseModel):
    property_id: int
    start_date: datetime
    end_date: datetime

class BookingCreate(BookingBase):
    pass

class BookingUpdate(BaseModel):
    status: str

class BookingResponse(BookingBase):
    id: int
    user_id: int
    total_price: float
    status: str
    created_at: datetime
    property: Optional[PropertyResponse] = None
    user: Optional[UserResponse] = None

    class Config:
        orm_mode = True
