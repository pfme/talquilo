"use client"
import React from 'react'
import { mockTenantData } from '@/lib/mockData'
import { MapPin, Phone, Mail, Calendar, CreditCard, Clock, CheckCircle2 } from 'lucide-react'

export default function InquilinoView() {
    const { currentRent, recentPayments } = mockTenantData

    return (
        <div className="space-y-10 animate-in fade-in duration-500">
            {/* Main Stats / Current Rent */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-10 items-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-5">
                        <CreditCard size={150} />
                    </div>

                    <div className="flex-1 space-y-6">
                        <div>
                            <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Estado del Alquiler</h3>
                            <h2 className="text-3xl font-black text-gray-800 leading-tight">{currentRent.property}</h2>
                            <p className="text-gray-400 font-medium flex items-center gap-1 mt-2">
                                <MapPin size={16} /> {currentRent.address}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-8">
                            <div>
                                <p className="text-gray-400 text-[10px] font-black uppercase tracking-wider mb-1">Monto Mensual</p>
                                <p className="text-3xl font-black text-[#E84265]">Bs {currentRent.amount.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-[10px] font-black uppercase tracking-wider mb-1">Próximo Vencimiento</p>
                                <div className="flex items-center gap-2 text-gray-800">
                                    <Calendar size={20} className="text-pink-400" />
                                    <p className="text-xl font-black">{currentRent.dueDate}</p>
                                </div>
                            </div>
                        </div>

                        <button className="bg-[#E84265] text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-pink-100 hover:scale-105 active:scale-95 transition-all w-full md:w-auto">
                            Pagar Ahora
                        </button>
                    </div>
                </div>

                {/* Owner Contact */}
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">Tu Propietario</h3>
                    <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
                        <div className="w-16 h-16 rounded-2xl bg-pink-50 flex items-center justify-center text-2xl font-black text-[#E84265]">
                            {currentRent.owner.name.charAt(0)}
                        </div>
                        <div>
                            <p className="font-black text-gray-800 text-lg uppercase tracking-tight">{currentRent.owner.name}</p>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Anfitrión Verificado</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <a href={`tel:${currentRent.owner.phone}`} className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors group">
                            <Phone size={20} className="text-gray-300 group-hover:text-pink-500 transition-colors" />
                            <p className="font-bold text-gray-600">{currentRent.owner.phone}</p>
                        </a>
                        <a href={`mailto:${currentRent.owner.email}`} className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors group">
                            <Mail size={20} className="text-gray-300 group-hover:text-pink-500 transition-colors" />
                            <p className="font-bold text-gray-600">{currentRent.owner.email}</p>
                        </a>
                    </div>
                </div>
            </div>

            {/* Payment History */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50">
                    <h3 className="text-xl font-bold text-gray-800">Historial de Pagos</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-50">
                    {recentPayments.map((payment) => (
                        <div key={payment.id} className="p-8 flex items-center gap-6 hover:bg-gray-50/50 transition-colors">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${payment.status === 'Pagado' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                                }`}>
                                {payment.status === 'Pagado' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                            </div>
                            <div>
                                <p className="text-sm font-black text-gray-400 uppercase tracking-widest leading-none mb-1">{payment.date}</p>
                                <p className="text-xl font-black text-gray-800">Bs {payment.amount.toLocaleString()}</p>
                                <p className={`text-[10px] font-black uppercase tracking-wider mt-1 ${payment.status === 'Pagado' ? 'text-green-500' : 'text-yellow-500'
                                    }`}>
                                    {payment.status}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-6 bg-gray-50/50 text-center">
                    <button className="text-sm font-bold text-gray-400 hover:text-[#E84265] transition-colors uppercase tracking-widest">
                        Descargar Reporte Completo
                    </button>
                </div>
            </div>
        </div>
    )
}
