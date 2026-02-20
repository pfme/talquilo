"use client"
import { useState } from 'react'
import api from '@/lib/api/client'
import { useRouter } from 'next/navigation'

export default function PublicarPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ 
    titulo: '', 
    precio: '', 
    ciudad: 'Santa Cruz', 
    tipo: 'hospedaje', 
    descripcion: '' 
  })

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    if(!form.titulo || !form.precio) return alert("Llená los campos, che")
    
    setLoading(true)
    try {
      await api.post('/api/properties/', { 
        ...form, 
        precio: parseFloat(form.precio),
        fotos: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"] // Foto temporal
      })
      alert("¡Propiedad publicada con éxito! 🚀")
      router.push('/dashboard')
    } catch (err) {
      console.error(err)
      alert("Error al publicar. Revisá si el backend está vivo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-[2.5rem] shadow-2xl">
        <h1 className="text-3xl font-black text-gray-800 mb-8">Nueva Propiedad 🏠</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-black uppercase text-gray-400 mb-2 ml-2">Título del anuncio</label>
            <input 
              className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#E84265] transition-all"
              placeholder="Ej: Quinta hermosa en el Urubó"
              onChange={e => setForm({...form, titulo: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase text-gray-400 mb-2 ml-2">Precio (Bs)</label>
              <input 
                type="number"
                className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#E84265]"
                placeholder="0.00"
                onChange={e => setForm({...form, precio: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-black uppercase text-gray-400 mb-2 ml-2">Tipo</label>
              <select 
                className="w-full p-4 bg-gray-50 rounded-2xl outline-none"
                onChange={e => setForm({...form, tipo: e.target.value})}
              >
                <option value="hospedaje">Hospedaje</option>
                <option value="cancha">Cancha</option>
                <option value="oficina">Oficina</option>
                <option value="churrasquera">Churrasquera</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase text-gray-400 mb-2 ml-2">Descripción</label>
            <textarea 
              className="w-full p-4 bg-gray-50 rounded-2xl outline-none h-32"
              placeholder="Contanos más sobre el espacio..."
              onChange={e => setForm({...form, descripcion: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#E84265] text-white py-5 rounded-2xl font-bold text-lg shadow-lg shadow-pink-200 hover:brightness-110 active:scale-95 transition-all"
          >
            {loading ? 'Publicando...' : 'Publicar Ahora'}
          </button>
          
          <button 
            type="button"
            onClick={() => router.back()}
            className="w-full text-gray-400 font-bold py-2"
          >
            Cancelar
          </button>
        </form>
      </div>
    </div>
  )
}
