"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PropertyCard from '@/components/ui/PropertyCard'
import { mockFeaturedProperties, mockCategories } from '@/lib/mockData'
import { Search, Map as MapIcon, Calendar, Users, Home, Trophy, Briefcase, Flame } from 'lucide-react'

export default function LandingPage() {
  const [tab, setTab] = useState('hospedaje')
  const [city, setCity] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [people, setPeople] = useState('2')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams({
      tipo: tab,
      ciudad: city,
      entrada: checkIn,
      salida: checkOut,
      personas: people
    })
    router.push(`/propiedades?${params.toString()}`)
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          {/* Background with Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80"
              alt="Hero Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#E84265E6] to-[#FF5A7ECF] mix-blend-multiply" />
          </div>

          <div className="relative z-10 text-center px-4 max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter leading-tight drop-shadow-2xl">
              Encuentra tu Espacio Perfecto <br /> en Bolivia
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
              Hospedaje, oficinas, canchas deportivas y más. <br /> Todo en un solo lugar.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-white text-[#E84265] rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 group">
                <Search size={18} className="group-hover:rotate-12 transition-transform" />
                Explorar Ahora
              </button>
              <button className="px-10 py-5 bg-transparent border-2 border-white/50 text-white rounded-2xl font-black uppercase tracking-widest text-xs backdrop-blur-sm hover:bg-white/10 hover:border-white transition-all flex items-center justify-center gap-3 group">
                <Home size={18} className="group-hover:-translate-y-1 transition-transform" />
                Publicar mi Espacio
              </button>
            </div>
          </div>
        </section>

        {/* SEARCH BOX */}
        <section className="max-w-6xl mx-auto px-6 -mt-32 relative z-20">
          <div className="bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-10 border border-gray-100 animate-in fade-in zoom-in-95 duration-700 delay-300">
            {/* TABS */}
            <div className="flex gap-8 mb-10 border-b border-gray-50 overflow-x-auto scrollbar-hide">
              <SearchTab active={tab === 'hospedaje'} onClick={() => setTab('hospedaje')} icon={<Home size={18} />}>Hospedaje</SearchTab>
              <SearchTab active={tab === 'cancha'} onClick={() => setTab('cancha')} icon={<Trophy size={18} />}>Canchas</SearchTab>
              <SearchTab active={tab === 'oficina'} onClick={() => setTab('oficina')} icon={<Briefcase size={18} />}>Oficinas</SearchTab>
              <SearchTab active={tab === 'churrasquera'} onClick={() => setTab('churrasquera')} icon={<Flame size={18} />}>Churrasqueras</SearchTab>
            </div>

            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-2">
                <SearchInput
                  label="¿Dónde?"
                  placeholder="Ciudad o zona"
                  value={city}
                  onChange={setCity}
                  icon={<MapIcon size={20} className="text-[#E84265]" />}
                />
              </div>
              <SearchInput
                label="Entrada"
                type="date"
                value={checkIn}
                onChange={setCheckIn}
                icon={<Calendar size={20} className="text-gray-400" />}
              />
              <SearchInput
                label="Salida"
                type="date"
                value={checkOut}
                onChange={setCheckOut}
                icon={<Calendar size={20} className="text-gray-400" />}
              />
              <SearchInput
                label="Personas"
                placeholder="2"
                value={people}
                onChange={setPeople}
                icon={<Users size={20} className="text-gray-400" />}
              />

              <div className="lg:col-span-5 mt-4">
                <button
                  type="submit"
                  className="w-full bg-[#E84265] text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm shadow-xl shadow-pink-100 hover:bg-[#C73557] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-4"
                >
                  <Search size={20} />
                  Buscar Disponibilidad
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* FEATURED PROPERTIES */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-4 uppercase italic">
              Espacios Destacados
            </h2>
            <div className="w-20 h-2 bg-[#E84265] mx-auto rounded-full mb-6" />
            <p className="text-gray-500 font-bold text-lg">Las mejores opciones seleccionadas para ti</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {mockFeaturedProperties.map((prop) => (
              <PropertyCard key={prop.id} {...prop} />
            ))}
          </div>

          <div className="mt-20 text-center">
            <button className="px-10 py-5 border-2 border-gray-200 text-gray-500 rounded-full font-black uppercase tracking-widest text-xs hover:border-[#E84265] hover:text-[#E84265] transition-all">
              Ver todas las propiedades
            </button>
          </div>
        </section>

        {/* EXPLORE BY CATEGORY */}
        <section className="py-24 bg-gray-50 border-y border-gray-100 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-slate-800 tracking-tighter mb-4">Explora por Categoría</h2>
              <p className="text-gray-400 font-medium">Encuentra el espacio perfecto para ti</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {mockCategories.map((cat) => (
                <div key={cat.name} className="bg-white p-8 rounded-3xl border border-gray-100 text-center group hover:border-[#E84265] hover:shadow-xl transition-all cursor-pointer">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{cat.icon}</div>
                  <h4 className="font-black text-gray-800 mb-2 truncate">{cat.name}</h4>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">{cat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <StatItem number="600+" label="Espacios Disponibles" />
            <StatItem number="15K+" label="Usuarios Activos" />
            <StatItem number="9+" label="Ciudades en Bolivia" />
            <StatItem number="4.8★" label="Calificación Promedio" />
          </div>
        </section>

        {/* MAP CTA */}
        <section className="py-24 bg-slate-50 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-black text-slate-800 tracking-tighter mb-6">Explora en el Mapa</h2>
            <p className="text-gray-500 font-medium mb-12 italic">Encuentra espacios cerca de ti con nuestro mapa interactivo</p>
            <button className="px-12 py-5 bg-blue-500 text-white rounded-2xl font-black tracking-widest text-xs uppercase shadow-xl shadow-blue-100 hover:bg-blue-600 hover:scale-105 transition-all flex items-center justify-center gap-3 mx-auto">
              <MapIcon size={20} />
              Ver Mapa Interactivo
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

function SearchTab({ active, onClick, icon, children }: { active: boolean, onClick: () => void, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 pb-6 border-b-4 transition-all whitespace-nowrap group ${active ? 'border-[#E84265] text-[#E84265]' : 'border-transparent text-gray-400 hover:text-gray-600'
        }`}
    >
      <span className={active ? 'text-[#E84265]' : 'text-gray-300 group-hover:text-gray-400'}>{icon}</span>
      <span className="text-sm font-black uppercase tracking-widest">{children}</span>
    </button>
  )
}

function SearchInput({ label, icon, ...props }: { label: string, icon: React.ReactNode, [key: string]: any }) {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-800 ml-1">
        {icon}
        {label}
      </label>
      <input
        {...props}
        className="w-full p-5 bg-slate-50 border border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#E84265] focus:ring-4 focus:ring-pink-50 transition-all font-bold text-slate-700"
      />
    </div>
  )
}

function StatItem({ number, label }: { number: string, label: string }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-5xl font-black text-[#E84265] tracking-tighter mb-2 italic">
        {number}
      </div>
      <div className="text-xs font-black uppercase tracking-widest text-slate-400">
        {label}
      </div>
    </div>
  )
}
