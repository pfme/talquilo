-- ==========================================
-- TABLA: properties (NUEVA ESTRUCTURA)
-- ==========================================
CREATE TABLE IF NOT EXISTS properties (
    -- Identificación
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Categorización
    tipo VARCHAR(50) NOT NULL, -- hospedaje, cancha, churrasquera, etc.
    subtipo VARCHAR(50), -- departamento, futbol-7, etc.
    
    -- Información básica
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    
    -- Ubicación
    ciudad VARCHAR(100) NOT NULL,
    zona VARCHAR(100),
    direccion TEXT,
    latitud NUMERIC(10, 8),
    longitud NUMERIC(11, 8),
    
    -- Características
    habitaciones INTEGER,
    banos INTEGER,
    capacidad_personas INTEGER,
    area_metros NUMERIC(10, 2),
    
    -- Amenidades (JSON)
    amenidades JSONB DEFAULT '{}',
    
    -- Precios
    precio_hora NUMERIC(10, 2),
    precio_noche NUMERIC(10, 2),
    precio_dia NUMERIC(10, 2),
    precio_semana NUMERIC(10, 2),
    precio_mes NUMERIC(10, 2),
    precio_evento NUMERIC(10, 2),
    deposito_garantia NUMERIC(10, 2),
    gastos_limpieza NUMERIC(10, 2),
    
    -- Restricciones
    tiempo_minimo_estadia VARCHAR(50),
    tiempo_maximo_estadia VARCHAR(50),
    
    -- Multimedia
    fotos JSONB DEFAULT '[]',
    video_url TEXT,
    tour_virtual_url TEXT,
    
    -- Estado
    publicado BOOLEAN DEFAULT FALSE,
    destacado BOOLEAN DEFAULT FALSE,
    verificado BOOLEAN DEFAULT FALSE,
    disponible BOOLEAN DEFAULT TRUE,
    
    -- Métricas
    visitas INTEGER DEFAULT 0,
    calificacion NUMERIC(3, 2) DEFAULT 0.0,
    total_resenas INTEGER DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para búsquedas rápidas
CREATE INDEX IF NOT EXISTS idx_properties_tipo ON properties(tipo);
CREATE INDEX IF NOT EXISTS idx_properties_ciudad ON properties(ciudad);
CREATE INDEX IF NOT EXISTS idx_properties_publicado ON properties(publicado);
CREATE INDEX IF NOT EXISTS idx_properties_disponible ON properties(disponible);
CREATE INDEX IF NOT EXISTS idx_properties_owner ON properties(owner_id);
