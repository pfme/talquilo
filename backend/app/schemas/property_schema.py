from pydantic import BaseModel, Field, ConfigDict, field_serializer
from typing import Optional, List, Dict, Any, Union
from decimal import Decimal
from datetime import datetime
from uuid import UUID

class PropertyCreate(BaseModel):
    tipo: str
    categoria: Optional[str] = None
    titulo: str = Field(min_length=10, max_length=255)
    descripcion: Optional[str] = None
    
    direccion: Optional[str] = None
    ciudad: str
    zona: Optional[str] = None
    latitud: Optional[Decimal] = None
    longitud: Optional[Decimal] = None
    
    capacidad_personas: Optional[int] = None
    
    moneda: str = "BOB"
    precio_hora: Optional[Decimal] = None
    precio_noche: Optional[Decimal] = None
    precio_dia: Optional[Decimal] = None
    precio_semana: Optional[Decimal] = None
    precio_mes: Optional[Decimal] = None
    
    deposito_garantia: Decimal = Field(default=0)
    gastos_limpieza: Decimal = Field(default=0)
    gastos_servicios: Decimal = Field(default=0)
    
    descuento_semanal: Decimal = Field(default=0)
    descuento_mensual: Decimal = Field(default=0)
    
    amenidades: Union[List[str], Dict[str, Any]] = []
    config_extra: Dict[str, Any] = {}
    
    reglas: Optional[str] = None
    politica_cancelacion: str = "flexible"
    check_in: Optional[str] = None
    check_out: Optional[str] = None
    
    minimo_estadia: int = Field(default=1)
    maximo_estadia: Optional[int] = None
    
    fotos: Union[List[str], List[Dict[str, str]]] = []
    video_tour: Optional[str] = None
    tour_virtual_360: Optional[str] = None

class PropertyUpdate(BaseModel):
    tipo: Optional[str] = None
    categoria: Optional[str] = None
    titulo: Optional[str] = None
    descripcion: Optional[str] = None
    config_extra: Optional[Dict[str, Any]] = None
    
    model_config = ConfigDict(from_attributes=True)

class PropertyResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: Union[str, UUID]
    owner_id: Union[str, UUID]
    tipo: str
    categoria: Optional[str]
    titulo: str
    descripcion: Optional[str]
    ciudad: str
    zona: Optional[str]
    direccion: Optional[str] = None
    latitud: Optional[Decimal] = None
    longitud: Optional[Decimal] = None
    capacidad_personas: Optional[int]
    precio_hora: Optional[Decimal]
    precio_noche: Optional[Decimal]
    precio_dia: Optional[Decimal]
    precio_mes: Optional[Decimal]
    amenidades: Optional[Union[List[str], Dict[str, Any]]] = None  # ✅ FIX: Acepta dict o list
    config_extra: Optional[Dict[str, Any]] = None
    fotos: Optional[List[str]] = None  # ✅ FIX: Opcional
    estado: str
    activo: bool
    vistas: int
    calificacion_promedio: Optional[Decimal]
    created_at: datetime
    updated_at: datetime
    
    # Serializers para convertir tipos no-JSON
    @field_serializer('id', 'owner_id', when_used='json')
    def serialize_uuid(self, value) -> str:
        """Convertir UUID a string"""
        return str(value)
    
    @field_serializer(
        'precio_hora', 'precio_noche', 'precio_dia', 
        'precio_semana', 'precio_mes', 'calificacion_promedio',
        when_used='json', check_fields=False
    )
    def serialize_decimal(self, value: Optional[Decimal]) -> Optional[float]:
        """Convertir Decimal a float"""
        return float(value) if value is not None else None

class PropertyListItem(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: Union[str, UUID]
    tipo: str
    titulo: str
    ciudad: str
    precio_hora: Optional[Decimal]
    precio_noche: Optional[Decimal]
    fotos: Optional[List[str]] = None
    calificacion_promedio: Optional[Decimal]
    
    # Serializers
    @field_serializer('id', when_used='json')
    def serialize_uuid(self, value) -> str:
        return str(value)
    
    @field_serializer(
        'precio_hora', 'precio_noche', 'calificacion_promedio',
        when_used='json', check_fields=False
    )
    def serialize_decimal(self, value: Optional[Decimal]) -> Optional[float]:
        return float(value) if value is not None else None
