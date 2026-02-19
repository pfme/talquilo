"use client"
import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'

export default function Home() {
  const [tab, setTab] = useState('hospedaje')

  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="relative h-[450px] flex items-center justify-center text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#E84265F2] to-[#FF5A7EE6] z-10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80')] bg-cover bg-center" />
          
          <div className="relative z-20 text-center max-w-3xl px-4">
            <h1 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-lg">
              Encuentra tu Espacio Perfecto en Bolivia
            </h1>
            <p className="text-lg opacity-90 mb-8 font-medium">
              Hospedaje, oficinas, canchas deportivas y más.
            </p>
          </div>
        </section>

        {/* SEARCH BOX ORIGINAL STYLE */}
        <section className="max-w-4xl mx-auto px-4 -mt-20 relative z-30">
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-50">
             {/* TABS */}
             <div className="flex gap-6 mb-8 overflow-x-auto pb-2 scrollbar-hide border-b border-gray-100">
                {['hospedaje', 'cancha', 'oficina', 'churrasquera'].map((t) => (
                  <button 
                    key={t}
                    onClick={() => setTab(t)}
                    className={`pb-3 text-sm font-bold transition-all whitespace-nowrap ${
                      tab === t ? 'text-[#E84265] border-b-4 border-[#E84265]' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {t.toUpperCase()}
                  </button>
                ))}
             </div>

             {/* FORM */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase ml-1">¿Dónde?</label>
                   <input type="text" placeholder="Ciudad o zona" className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#E84265] transition-all" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Fecha</label>
                   <input type="date" className="w-full p-4 bg-gray-50 rounded-2xl outline-none" />
                </div>
                <div className="flex items-end">
                   <button className="w-full bg-[#E84265] text-white h-[58px] rounded-2xl font-bold shadow-lg shadow-pink-100 hover:brightness-110 active:scale-95 transition-all">
                      Buscar {tab}
                   </button>
                </div>
             </div>
          </div>
        </section>
      </main>
    </>
  )
}
