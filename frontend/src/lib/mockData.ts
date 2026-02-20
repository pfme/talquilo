export const mockProperties = [
    {
        id: '1',
        title: 'Departamento Moderno Equipetrol',
        type: 'Departamento',
        price: 3500,
        status: 'Alquilado',
        tenant: 'Juan Pérez',
        nextCollection: '2026-03-01',
        earnings: 3500,
        views: 450,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267'
    },
    {
        id: '2',
        title: 'Cancha de Fútbol 5 El Bajón',
        type: 'Cancha',
        price: 150,
        status: 'Disponible',
        tenant: null,
        nextCollection: null,
        earnings: 1200,
        views: 120,
        image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6'
    },
    {
        id: '3',
        title: 'Oficina Central Business Hub',
        type: 'Oficina',
        price: 2000,
        status: 'Pausado',
        tenant: null,
        nextCollection: null,
        earnings: 0,
        views: 85,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c'
    }
];

export const mockPayments = [
    { id: '1', amount: 3500, date: '2026-02-01', status: 'Pagado', property: 'Dep. Equipetrol' },
    { id: '2', amount: 3500, date: '2026-01-01', status: 'Pagado', property: 'Dep. Equipetrol' },
    { id: '3', amount: 150, date: '2026-02-15', status: 'Pendiente', property: 'Cancha El Bajón' }
];

export const mockAlerts = [
    { id: '1', type: 'Mantenimiento', message: 'Solicitud de reparación de grifo en Dep. Equipetrol', date: 'Hace 2 horas' },
    { id: '2', type: 'Contrato', message: 'Contrato por vencer en Cancha El Bajón', date: 'Mañana' }
];

export const mockTenantData = {
    currentRent: {
        property: 'Departamento Moderno Equipetrol',
        address: 'Av. San Martín, Calle 7 Oeste, Equipetrol',
        amount: 3500,
        dueDate: '2026-03-01',
        owner: {
            name: 'Carlos Schmidt',
            phone: '+591 70012345',
            email: 'carlos@talquilo.lat'
        }
    },
    recentPayments: [
        { id: '1', amount: 3500, date: '2026-02-01', status: 'Pagado' },
        { id: '2', amount: 3500, date: '2026-01-01', status: 'Pagado' },
        { id: '3', amount: 3500, date: '2025-12-01', status: 'Pagado' }
    ]
};

export const mockFeaturedProperties = [
    {
        id: 'f1',
        title: 'Cancha Básquet Techada',
        type: 'Cancha',
        price: 180,
        unit: 'hora',
        location: 'Sucre',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1544919936-06239df5da19?w=800&q=80'
    },
    {
        id: 'f2',
        title: 'Cancha Sintética Premium - Zona Sur',
        type: 'Cancha',
        price: 250,
        unit: 'hora',
        location: 'La Paz',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&q=80'
    },
    {
        id: 'f3',
        title: 'Galpón Industrial 500m²',
        type: 'Galpón',
        price: null,
        unit: 'consultar',
        location: 'El Alto',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1586528116311-ad86d306b398?w=800&q=80'
    },
    {
        id: 'f4',
        title: 'Oficina Ejecutiva Equipetrol',
        type: 'Oficina',
        price: 1500,
        unit: 'mes',
        location: 'Santa Cruz',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'
    }
];

export const mockCategories = [
    { name: 'Hospedaje', icon: '🏠', description: 'Departamentos, casas y habitaciones' },
    { name: 'Canchas Deportivas', icon: '⚽', description: 'Fútbol, básquet, vóley y más' },
    { name: 'Churrasqueras', icon: '🔥', description: 'Espacios para parrilladas' },
    { name: 'Oficinas', icon: '💼', description: 'Coworking y espacios privados' },
    { name: 'Salones de Eventos', icon: '🎉', description: 'Espacios para celebraciones' },
    { name: 'Parqueos', icon: '🚗', description: 'Estacionamientos seguros' },
    { name: 'Depósitos', icon: '📦', description: 'Almacenamiento seguro' },
    { name: 'Galpones', icon: '🏭', description: 'Espacios industriales' }
];
