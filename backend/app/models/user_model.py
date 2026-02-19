from sqlalchemy import Column, String, Boolean, TIMESTAMP, ARRAY, Text, Integer, Numeric, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime
from ..core.database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(Text, nullable=False)
    
    full_name = Column(String(200), nullable=False)
    phone = Column(String(50))
    
    # Sistema de roles múltiples
    roles = Column(ARRAY(String), default=['inquilino'], nullable=False)
    
    # Flags rápidos
    is_owner = Column(Boolean, default=False)
    owner_verified = Column(Boolean, default=False)
    
    # Verificación
    verified = Column(Boolean, default=False)
    verification_token = Column(String(255))
    
    # Estado
    active = Column(Boolean, default=True)
    
    # Metadata
    created_at = Column(TIMESTAMP, default=datetime.utcnow)
    updated_at = Column(TIMESTAMP, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relaciones (solo owner_profile, quitamos properties para evitar circular)
    owner_profile = relationship("Owner", back_populates="user", uselist=False, lazy="select")
    bookings = relationship("Booking", back_populates="user")
    
    def has_role(self, role: str) -> bool:
        """Verificar si el usuario tiene un rol específico"""
        return role in (self.roles or [])
    
    def add_role(self, role: str):
        """Agregar un rol al usuario"""
        if not self.roles:
            self.roles = []
        if role not in self.roles:
            self.roles.append(role)
    
    def remove_role(self, role: str):
        """Remover un rol del usuario"""
        if self.roles and role in self.roles:
            self.roles.remove(role)


class Owner(Base):
    __tablename__ = "owners"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey('users.id', ondelete='CASCADE'), unique=True, nullable=False)
    
    tipo_propietario = Column(String(50), default='individual')
    razon_social = Column(String(200))
    nit = Column(String(50))
    
    ci = Column(String(50))
    ci_foto_frontal = Column(String(500))
    ci_foto_reverso = Column(String(500))
    
    banco = Column(String(100))
    numero_cuenta = Column(String(100))
    tipo_cuenta = Column(String(50))
    
    verificado = Column(Boolean, default=False)
    fecha_verificacion = Column(TIMESTAMP)
    
    propiedades_publicadas = Column(Integer, default=0)
    reservas_totales = Column(Integer, default=0)
    calificacion_promedio = Column(Numeric(3, 2), default=0)
    
    created_at = Column(TIMESTAMP, default=datetime.utcnow)
    updated_at = Column(TIMESTAMP, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relación con User
    user = relationship("User", back_populates="owner_profile")
