"use client"
import { useEffect, useState } from 'react'
import api from '@/lib/api/client'
import Navbar from '@/components/layout/Navbar'
import PropertyCard from '@/components/properties/PropertyCard'

export default function ExplorarPage() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/properties/')
      .then(res => {
        setProperties(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-black text-gray-900 tracking-tighter">Explorar Espacios</h1>
          <p className="text-gray-500">Encuentra los mejores lugares disponibles en Bolivia</p>
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-80 bg-gray-200 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {properties.map((prop: any) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
            {properties.length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed">
                <p className="text-gray-400 font-medium">No se encontraron propiedades aún.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
