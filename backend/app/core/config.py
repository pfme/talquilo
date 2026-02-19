import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    """
    Configuración de la aplicación.
    Lee variables de entorno pasadas por docker-compose.yml
    """
    
    # Variables de PostgreSQL (pasadas por docker-compose)
    POSTGRES_USER: str = "talquilo"
    POSTGRES_PASSWORD: str = "talquilo2025"
    POSTGRES_DB: str = "talquilo_db"
    POSTGRES_HOST: str = "db"
    POSTGRES_PORT: str = "5432"
    
    # JWT y Seguridad
    SECRET_KEY: str = "CAMBIAR_EN_PRODUCCION_CON_openssl_rand_hex_32"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 horas
    
    # URLs
    FRONTEND_URL: str = "https://talquilo.lat"
    API_URL: str = "https://api.talquilo.lat"
    
    # Construir DATABASE_URL dinámicamente
    @property
    def DATABASE_URL(self) -> str:
        """
        Construye la URL de conexión a PostgreSQL.
        Usa las variables individuales pasadas por docker-compose.
        """
        return (
            f"postgresql://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}"
            f"@{self.POSTGRES_HOST}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"
        )
    
    class Config:
        # Permite sobrescribir desde variables de entorno
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = False

# Instancia global de configuración
settings = Settings()
