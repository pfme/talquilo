from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import logging
import os
from app.api import routes_users, routes_auth, routes_properties, routes_availability, routes_uploads, routes_bookings, routes_favorites
from app.models.user_model import Base
from app.models.property_model import Base as PropertyBase
from app.models.booking_model import Base as BookingBase
from app.core.database import engine

# Configuración de logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

app = FastAPI(title="T-Alquilo API", version="1.0.0")

# Crear directorio de uploads
os.makedirs("uploads", exist_ok=True)
app.mount("/static", StaticFiles(directory="uploads"), name="static")

# Crear tablas
Base.metadata.create_all(bind=engine)
PropertyBase.metadata.create_all(bind=engine)
BookingBase.metadata.create_all(bind=engine)

# --- CONFIGURACIÓN DE CORS PARA PRODUCCIÓN ---
origins = [
    "https://talquilo.lat",
    "http://talquilo.lat",
    "https://api.talquilo.lat",
    "http://api.talquilo.lat",
    "http://localhost:3000",
    "http://localhost:18081",
    "http://57.128.241.127:18081",
    "http://57.128.241.127:18080",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def log_requests(request, call_next):
    logger.info(f"Incoming request: {request.method} {request.url}")
    response = await call_next(request)
    logger.info(f"Response status: {response.status_code}")
    return response

# Incluir rutas
app.include_router(routes_users.router)
app.include_router(routes_auth.router)
app.include_router(routes_favorites.router)
app.include_router(routes_properties.router)
app.include_router(routes_availability.router)
app.include_router(routes_uploads.router)
app.include_router(routes_bookings.router)

@app.get("/")
def root():
    return {"message": "Bienvenido a T-Alquilo API", "status": "online"}

@app.get("/api/health")
def health():
    return {"status": "ok", "service": "T-Alquilo Backend"}
