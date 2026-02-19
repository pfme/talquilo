"use client"
import { useEffect, useState } from 'react'
import api from '@/lib/api/client'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Intentamos traer los datos del usuario logueado
    api.get('/api/users/me')
      .then(res => setUser(res.data))
      .catch(() => window.location.href = '/login')
  }, [])

  if (!user) return <div className="p-8">Cargando dashboard...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <nav className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
        <h1 className="text-xl font-bold text-indigo-600">Panel T-ALQUILO</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Hola, {user.full_name || 'Usuario'}</span>
          <button 
            onClick={() => { localStorage.clear(); window.location.href = '/login'; }}
            className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200"
          >
            Salir
          </button>
        </div>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-indigo-500">
          <h3 className="text-gray-500 text-sm font-medium">Propiedades</h3>
          <p className="text-3xl font-bold mt-2">--</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-green-500">
          <h3 className="text-gray-500 text-sm font-medium">Reservas Hoy</h3>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-purple-500">
          <h3 className="text-gray-500 text-sm font-medium">Ganancias</h3>
          <p className="text-3xl font-bold mt-2">0 Bs.</p>
        </div>
      </div>
    </div>
  )
}
