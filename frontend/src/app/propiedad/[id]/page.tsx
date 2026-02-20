"use client"
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import api from '@/lib/api/client'
import Navbar from '@/components/layout/Navbar'

export default function DetailPage() {
    const { id } = useParams()
    const router = useRouter()
    const [property, setProperty] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (id) {
            api.get(`/api/properties/${id}`)
                .then(res => {
                    setProperty(res.data)
                    setLoading(false)
                })
                .catch(() => {
                    setLoading(false)
                })
        }
    }, [id])

    if (loading) return <div className="p-20 text-center font-bold text-[#E84265]">Cargando detalle...</div>
    if (!property) return <div className="p-20 text-center font-bold text-gray-400">Propiedad no encontrada :(</div>

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <div className="max-w-6xl mx-auto p-6 md:p-12">
                <button onClick={() => router.back()} className="text-gray-400 font-bold mb-6 flex items-center gap-2">
                    ← Volver
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[400px]">
                        <img
                            src={property.fotos?.[0] || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"}
                            alt={property.titulo}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="flex flex-col justify-center">
                        <span className="bg-pink-50 text-[#E84265] px-4 py-1 rounded-full text-xs font-black uppercase w-fit mb-4">
                            {property.tipo}
                        </span>
                        <h1 className="text-4xl font-black text-gray-800 mb-2">{property.titulo}</h1>
                        <p className="text-gray-400 text-lg mb-8">📍 {property.ciudad}</p>

                        <p className="text-gray-600 mb-10 leading-relaxed">
                            {property.descripcion || "Sin descripción disponible."}
                        </p>

                        <div className="bg-gray-50 p-8 rounded-[2.5rem] flex items-center justify-between">
                            <div>
                                <p className="text-xs font-black text-gray-400 uppercase mb-1">Precio</p>
                                <p className="text-3xl font-black text-gray-800">
                                    Bs {property.precio_noche || property.precio_hora}
                                    <span className="text-sm text-gray-400 font-bold ml-1 uppercase">/{property.precio_noche ? 'noche' : 'hora'}</span>
                                </p>
                            </div>
                            <button className="bg-[#E84265] text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-pink-100 hover:scale-105 transition-transform">
                                Reservar Ya
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
