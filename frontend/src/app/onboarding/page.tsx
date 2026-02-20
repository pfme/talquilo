"use client"
import React, { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import PropietarioForm from '@/components/forms/PropietarioForm'
import InquilinoForm from '@/components/forms/InquilinoForm'
import { Building2, User } from 'lucide-react'

export default function OnboardingPage() {
    const [role, setRole] = useState<'propietario' | 'inquilino' | null>(null)

    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col font-sans">
            <Navbar />

            <main className="flex-1 p-6 md:p-12">
                <div className="max-w-4xl mx-auto space-y-12">
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <h1 className="text-5xl font-black text-gray-800 tracking-tighter uppercase italic">Bienvenido a T-Alquilo</h1>
                        <p className="text-xl text-gray-400 font-medium">Completa tu perfil para empezar a vivir la experiencia</p>
                    </div>

                    {!role ? (
                        /* Role Selection */
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                            <RoleCard
                                icon={<Building2 size={48} />}
                                title="Propietario"
                                description="Quiero publicar mis propiedades, canchas o espacios y gestionar mis ingresos."
                                onClick={() => setRole('propietario')}
                                color="hover:border-[#E84265] hover:text-[#E84265]"
                            />
                            <RoleCard
                                icon={<User size={48} />}
                                title="Inquilino"
                                description="Busco un lugar para vivir, jugar o trabajar con la mejor experiencia de usuario."
                                onClick={() => setRole('inquilino')}
                                color="hover:border-green-400 hover:text-green-500"
                            />
                        </div>
                    ) : (
                        /* Form Area */
                        <div className="space-y-8 animate-in fade-in duration-500">
                            <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${role === 'propietario' ? 'bg-pink-100 text-[#E84265]' : 'bg-green-100 text-green-600'}`}>
                                        {role === 'propietario' ? <Building2 size={24} /> : <User size={24} />}
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-gray-800 tracking-tight uppercase italic">{role === 'propietario' ? 'Perfil de Propietario' : 'Perfil de Inquilino'}</h2>
                                        <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Paso Final: Onboarding</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setRole(null)}
                                    className="text-gray-400 font-bold hover:text-gray-600 transition-colors text-sm uppercase tracking-widest"
                                >
                                    Cambiar Rol
                                </button>
                            </div>

                            {role === 'propietario' ? <PropietarioForm /> : <InquilinoForm />}
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

function RoleCard({ icon, title, description, onClick, color }: { icon: React.ReactNode, title: string, description: string, onClick: () => void, color: string }) {
    return (
        <button
            onClick={onClick}
            className={`bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 text-left space-y-6 transition-all group ${color} hover:-translate-y-2 hover:shadow-xl`}
        >
            <div className="w-20 h-20 rounded-3xl bg-gray-50 flex items-center justify-center transition-colors group-hover:bg-current group-hover:bg-opacity-10">
                {icon}
            </div>
            <div>
                <h3 className="text-4xl font-black tracking-tighter uppercase italic">{title}</h3>
                <p className="text-gray-400 font-medium leading-relaxed mt-2">{description}</p>
            </div>
            <div className="pt-4 flex items-center gap-2 font-black uppercase tracking-widest text-xs">
                Comenzar registro <span className="group-hover:translate-x-2 transition-transform">→</span>
            </div>
        </button>
    )
}
