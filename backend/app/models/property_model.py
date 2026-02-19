from sqlalchemy import Column, String, Text, Integer, Boolean, TIMESTAMP, ForeignKey, Numeric, Enum, Index
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime
from ..core.database import Base
import enum

# ==================== ENUMS ====================
class TipoPropiedad(str, enum.Enum):
    HOSPEDAJE = "hospedaje"
    CANCHA = "cancha"
    CHURRASQUERA = "churrasquera"
    OFICINA = "oficina"
    SALON_EVENTOS = "salon_eventos"
    DEPOSITO = "deposito"
    PARQUEO = "parqueo"
    GALPON = "galpon"
    # Nuevas categorías
    ELECTRONICOS = "electronicos"
    MOTORES = "motores"
    ELECTRODOMESTICOS = "electrodomesticos"
    MUEBLES = "muebles"
    HERRAMIENTAS = "herramientas"
    EQUIPOS_MEDICOS = "equipos_medicos"
    ESPACIOS_COMERCIALES = "espacios_comerciales"
    MISCELANEOS = "miscelaneos"

class EstadoPropiedad(str, enum.Enum):
    PENDIENTE = "pendiente"
    PUBLICADO = "publicado"
    PAUSADO = "pausado"
    RECHAZADO = "rechazado"

class PoliticaCancelacion(str, enum.Enum):
    FLEXIBLE = "flexible"
    MODERADA = "moderada"
    ESTRICTA = "estricta"

class Moneda(str, enum.Enum):
    BOB = "BOB"
    USD = "USD"

# ==================== MODELO PROPERTY ====================
class Property(Base):
    __tablename__ = "properties"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    owner_id = Column(UUID(as_uuid=True), ForeignKey('users.id'), nullable=False)
    
    # Relación con User
    owner = relationship("User")
    
    # Relación con Bookings
    bookings = relationship("Booking", back_populates="property")
    
    # Tipo y clasificación
    tipo = Column(String(50), nullable=False, index=True)
    categoria = Column(String(50))
    
    # Información básica
    titulo = Column(String(255), nullable=False)
    descripcion = Column(Text)
    
    # Ubicación
    direccion = Column(Text)
    ciudad = Column(String(100), nullable=False, index=True)
    zona = Column(String(100))
    latitud = Column(Numeric(10, 8))
    longitud = Column(Numeric(11, 8))
    
    # Capacidad
    capacidad_personas = Column(Integer)
    
    # Precios
    moneda = Column(String(10), default='BOB')
    precio_hora = Column(Numeric(10, 2))
    precio_noche = Column(Numeric(10, 2))
    precio_dia = Column(Numeric(10, 2))
    precio_semana = Column(Numeric(10, 2))
    precio_mes = Column(Numeric(10, 2))
    
    # Costos adicionales
    deposito_garantia = Column(Numeric(10, 2), default=0)
    gastos_limpieza = Column(Numeric(10, 2), default=0)
    gastos_servicios = Column(Numeric(10, 2), default=0)
    
    # Descuentos
    descuento_semanal = Column(Numeric(5, 2), default=0)
    descuento_mensual = Column(Numeric(5, 2), default=0)
    
    # Amenidades
    amenidades = Column(JSONB, default=[])
    
    # Config específica por tipo (CRÍTICO)
    config_extra = Column(JSONB, default={})
    
    # Reglas y políticas
    reglas = Column(Text)
    politica_cancelacion = Column(String(50), default='flexible')
    check_in = Column(String(10))
    check_out = Column(String(10))
    
    # Disponibilidad
    minimo_estadia = Column(Integer, default=1)
    maximo_estadia = Column(Integer)
    
    # Multimedia
    fotos = Column(JSONB, default=[])
    video_tour = Column(String(500))
    tour_virtual_360 = Column(String(500))
    
    # Precios dinámicos
    precio_dinamico = Column(JSONB, default={})
    
    # Estado
    estado = Column(String(50), default='pendiente')
    activo = Column(Boolean, default=True)
    verificado = Column(Boolean, default=False)
    
    # Estadísticas
    vistas = Column(Integer, default=0)
    reservas_totales = Column(Integer, default=0)
    calificacion_promedio = Column(Numeric(3, 2), default=0)
    
    # Metadata
    created_at = Column(TIMESTAMP, default=datetime.utcnow)
    updated_at = Column(TIMESTAMP, default=datetime.utcnow, onupdate=datetime.utcnow)


# ==================== VALIDACIONES ====================
ALLOWED_CONFIG_KEYS = {
    'hospedaje': [
        "habitaciones", "camas", "banos", "metros_cuadrados",
        "tipo_camas", "cocina_equipada", "permite_mascotas",
        "permite_fumar", "check_in", "check_out"
    ],
    'cancha': [
        "deporte", "tipo_superficie", "dimensiones", "iluminacion",
        "vestuarios", "numero_jugadores", "gradas"
    ],
    'churrasquera': [
        "tipo_parrilla", "numero_parrillas", "mesas", "sillas",
        "techado", "cocina_auxiliar", "refrigerador"
    ],
    'oficina': [
        "tipo", "escritorios", "salas_reunion", "internet_velocidad",
        "impresora", "cafe_incluido"
    ],
    'salon_eventos': [
        "capacidad_sentados", "capacidad_parados", "escenario",
        "sistema_audio", "iluminacion_profesional", "mesas", "sillas"
    ],
    'deposito': [
        "metros_cuadrados", "altura_techo", "tipo_acceso",
        "vigilancia", "climatizado"
    ],
    'parqueo': [
        "tipo", "techado", "vigilancia", "altura_maxima", "tipo_vehiculo"
    ],
    'galpon': [
        "metros_cuadrados", "altura_techo", "tipo", "portones_grandes"
    ],
    # Nuevas categorías
    'electronicos': [
        "tipo_dispositivo", "marca", "modelo", "estado", "ano_fabricacion",
        "garantia", "accesorios_incluidos"
    ],
    'motores': [
        "tipo_motor", "marca", "modelo", "cilindrada", "potencia",
        "ano_fabricacion", "kilometraje", "tipo_combustible"
    ],
    'electrodomesticos': [
        "tipo_electrodomestico", "marca", "modelo", "capacidad",
        "consumo_energia", "estado", "ano_fabricacion"
    ],
    'muebles': [
        "tipo_mueble", "material", "dimensiones", "color",
        "estado", "estilo"
    ],
    'herramientas': [
        "tipo_herramienta", "marca", "estado", "electrica_manual",
        "accesorios_incluidos"
    ],
    'equipos_medicos': [
        "tipo_equipo", "marca", "modelo", "certificaciones",
        "estado", "ano_fabricacion", "mantenimiento_incluido"
    ],
    'espacios_comerciales': [
        "tipo_espacio", "metros_cuadrados", "ubicacion_comercial",
        "aforo", "servicios_incluidos", "horario_disponible"
    ],
    'miscelaneos': [
        "categoria", "descripcion_detallada", "estado", "dimensiones"
    ]
}

REQUIRED_CONFIG_KEYS = {
    'hospedaje': ["habitaciones", "banos"],
    'cancha': ["deporte", "tipo_superficie", "dimensiones", "numero_jugadores"],
    'churrasquera': ["tipo_parrilla", "numero_parrillas"],
    'oficina': ["tipo", "escritorios"],
    'salon_eventos': ["capacidad_sentados"],
    'deposito': ["metros_cuadrados"],
    'parqueo': ["tipo"],
    'galpon': ["metros_cuadrados", "altura_techo"],
    # Nuevas categorías
    'electronicos': ["tipo_dispositivo", "marca", "estado"],
    'motores': ["tipo_motor", "marca", "cilindrada"],
    'electrodomesticos': ["tipo_electrodomestico", "marca"],
    'muebles': ["tipo_mueble", "material"],
    'herramientas': ["tipo_herramienta", "estado"],
    'equipos_medicos': ["tipo_equipo", "certificaciones"],
    'espacios_comerciales': ["tipo_espacio", "metros_cuadrados"],
    'miscelaneos': ["categoria", "descripcion_detallada"]
}
