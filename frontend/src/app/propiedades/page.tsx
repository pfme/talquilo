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
        console.log("Datos:", res.data)
        setProperties(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error("Error:", err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-black mb-8">Explorar Espacios</h1>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[1,2,3,4].map(i => <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {properties.length > 0 ? (
              properties.map((p: any) => <PropertyCard key={p.id} property={p} />)
            ) : (
              <p className="col-span-full text-center py-20 text-gray-400">No hay propiedades registradas aún.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
