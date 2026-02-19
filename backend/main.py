from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import logging
from app.api import routes_users, routes_auth, routes_properties, routes_availability, routes_uploads, routes_bookings, routes_favorites # ← MODIFICADO
from app.models.user_model import Base
from app.models.property_model import Base as PropertyBase
from app.models.booking_model import Base as BookingBase # ← AGREGADO
from app.core.database import engine
import os

# Configuración de logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="T-Alquilo API",
    version="1.0.0",
    description="Plataforma de alquileres en Bolivia"
)

# Crear directorio de uploads si no existe
os.makedirs("uploads", exist_ok=True)

# Montar archivos estáticos
app.mount("/static", StaticFiles(directory="uploads"), name="static")

# Crear tablas si no existen
Base.metadata.create_all(bind=engine)
PropertyBase.metadata.create_all(bind=engine)
BookingBase.metadata.create_all(bind=engine) # ← AGREGADO

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://talquilo.lat",
        "http://talquilo.lat",
        "https://www.talquilo.lat", 
        "http://www.talquilo.lat",
        "https://api.talquilo.lat",
        "http://api.talquilo.lat",
        "http://172.15.16.89:18080",
        "http://localhost:18080",
        "*"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir rutas
app.include_router(routes_users.router)
app.include_router(routes_auth.router)
app.include_router(routes_favorites.router)
app.include_router(routes_properties.router)
app.include_router(routes_availability.router)
app.include_router(routes_uploads.router)
app.include_router(routes_bookings.router) # ← AGREGADO

@app.get("/")
def root():
    """Endpoint raíz"""
    return {
        "message": "Bienvenido a T-Alquilo API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/api/health"
    }

@app.get("/api/health")
def health():
    """Endpoint de salud"""
    logger.info("Health check realizado")
    return {
        "status": "ok",
        "service": "T-Alquilo Backend",
        "database": "connected"
    }

# Montar frontend al final para que no sobreescriba rutas de API
# Asegurarse que ../frontend existe
if os.path.exists("../frontend"):
    app.mount("/", StaticFiles(directory="../frontend", html=True), name="frontend")
else:
    logger.warning("Directorio ../frontend no encontrado. Frontend no servido.")

# Configurar CORS correctamente
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://talquilo.lat", "http://localhost:18081"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configurar CORS correctamente
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://talquilo.lat", "http://localhost:18081"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
