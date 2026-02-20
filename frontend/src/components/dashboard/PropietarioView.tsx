"use client"
import React from 'react'
import { mockProperties, mockAlerts } from '@/lib/mockData'
import { Home, DollarSign, Users, TrendingUp, AlertCircle, ExternalLink, MoreVertical } from 'lucide-react'

export default function PropietarioView() {
    const totalEarnings = mockProperties.reduce((sum, p) => sum + p.earnings, 0)
    const occupiedCount = mockProperties.filter(p => p.status === 'Alquilado').length
    const occupancyRate = (occupiedCount / mockProperties.length) * 100

    return (
        <div className="space-y-10 animate-in fade-in duration-500">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Ingresos Mensuales"
                    value={`Bs ${totalEarnings.toLocaleString()}`}
                    icon={<DollarSign className="text-green-500" />}
                    color="border-green-400"
                />
                <StatCard
                    title="Tasa de Ocupación"
                    value={`${occupancyRate.toFixed(0)}%`}
                    icon={<TrendingUp className="text-blue-500" />}
                    color="border-blue-400"
                />
                <StatCard
                    title="Pagos Pendientes"
                    value="2"
                    icon={<AlertCircle className="text-yellow-500" />}
                    color="border-yellow-400"
                />
                <StatCard
                    title="Total Propiedades"
                    value={mockProperties.length.toString()}
                    icon={<Home className="text-[#E84265]" />}
                    color="border-[#E84265]"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Properties Table */}
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                        <h3 className="text-xl font-bold text-gray-800">Mis Propiedades</h3>
                        <button className="text-sm font-bold text-[#E84265] hover:underline flex items-center gap-1">
                            Ver todas <ExternalLink size={14} />
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 text-gray-400 text-xs font-black uppercase tracking-widest">
                                    <th className="px-8 py-4">Propiedad</th>
                                    <th className="px-8 py-4">Estado</th>
                                    <th className="px-8 py-4">Inquilino</th>
                                    <th className="px-8 py-4">Sig. Cobro</th>
                                    <th className="px-8 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {mockProperties.map((prop) => (
                                    <tr key={prop.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <img src={prop.image} alt="" className="w-12 h-12 rounded-xl object-cover border border-gray-100" />
                                                <div>
                                                    <p className="font-bold text-gray-800">{prop.title}</p>
                                                    <p className="text-xs text-gray-400">{prop.type}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${prop.status === 'Alquilado' ? 'bg-green-100 text-green-600' :
                                                    prop.status === 'Disponible' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                                                }`}>
                                                {prop.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-medium text-gray-600">
                                            {prop.tenant || '-'}
                                        </td>
                                        <td className="px-8 py-6 text-sm font-medium text-gray-600 uppercase">
                                            {prop.nextCollection || '-'}
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button className="text-gray-300 hover:text-gray-600 transition-colors">
                                                <MoreVertical size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Alerts Section */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 font-display">Alertas</h3>
                        <div className="space-y-4">
                            {mockAlerts.map((alert) => (
                                <div key={alert.id} className="flex gap-4 p-4 rounded-2xl bg-gray-50/50 border border-gray-50 hover:border-pink-100 transition-colors cursor-pointer group">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${alert.type === 'Mantenimiento' ? 'bg-yellow-100 text-yellow-600' : 'bg-pink-100 text-pink-600'
                                        }`}>
                                        <AlertCircle size={20} />
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-start mb-1">
                                            <p className="text-xs font-black uppercase text-gray-400 tracking-wider font-display">{alert.type}</p>
                                            <span className="text-[10px] text-gray-400 font-medium">{alert.date}</span>
                                        </div>
                                        <p className="text-sm font-bold text-gray-700 leading-tight group-hover:text-pink-600 transition-colors">{alert.message}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-4 rounded-2xl border-2 border-dashed border-gray-100 text-gray-400 font-bold hover:border-[#E84265] hover:text-[#E84265] transition-all">
                            Ver Historial Completo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatCard({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) {
    return (
        <div className={`bg-white p-8 rounded-[2.5rem] shadow-sm border-b-8 ${color} border border-gray-50 hover:-translate-y-1 transition-transform`}>
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">{title}</h3>
                <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
            </div>
            <p className="text-4xl font-black text-gray-800 tracking-tighter">{value}</p>
        </div>
    )
}
