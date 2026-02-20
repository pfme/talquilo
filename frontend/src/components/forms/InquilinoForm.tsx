"use client"
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { User, Briefcase, ShieldCheck, CheckCircle } from 'lucide-react'

const tenantSchema = z.object({
    fullName: z.string().min(5, "El nombre completo es muy corto"),
    ci: z.string().min(7, "CI inválido"),
    phone: z.string().min(8, "Teléfono inválido"),
    email: z.string().email("Email inválido"),
    birthDate: z.string().min(1, "Fecha de nacimiento requerida"),
    profession: z.string().min(3, "Profesión requerida"),
    monthlyIncome: z.number().min(0, "Monto inválido"),
    guarantorName: z.string().optional()
})

type TenantFormValues = z.infer<typeof tenantSchema>

export default function InquilinoForm() {
    const [submitted, setSubmitted] = useState(false)
    const { register, handleSubmit, formState: { errors } } = useForm<TenantFormValues>({
        resolver: zodResolver(tenantSchema)
    })

    const onSubmit = (data: TenantFormValues) => {
        console.log("Tenant Data:", data)
        setSubmitted(true)
    }

    if (submitted) {
        return (
            <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-pink-50 text-center space-y-6 animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle size={40} />
                </div>
                <h2 className="text-3xl font-black text-gray-800 tracking-tighter uppercase italic">¡Perfil Completado!</h2>
                <p className="text-gray-400 font-medium">Tus datos están listos. Ahora puedes buscar y alquilar propiedades con mayor confianza de los propietarios.</p>
                <button onClick={() => setSubmitted(false)} className="text-[#E84265] font-black uppercase tracking-widest text-xs hover:underline">
                    Volver a editar
                </button>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Personal Info */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
                <div className="flex items-center gap-4 text-[#E84265]">
                    <User size={28} />
                    <h3 className="text-2xl font-black tracking-tight uppercase italic">Datos Personales</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Nombre Completo</label>
                        <input
                            {...register("fullName")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                            placeholder="Juan Pérez"
                        />
                        {errors.fullName && <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{errors.fullName.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">CI / Documento</label>
                        <input
                            {...register("ci")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                            placeholder="1234567 SC"
                        />
                        {errors.ci && <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{errors.ci.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email</label>
                        <input
                            {...register("email")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                            placeholder="juan@talquilo.lat"
                        />
                        {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{errors.email.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Fecha de Nacimiento</label>
                        <input
                            type="date"
                            {...register("birthDate")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                        />
                        {errors.birthDate && <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{errors.birthDate.message}</p>}
                    </div>
                </div>
            </section>

            {/* Work / Guarantee Info */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
                <div className="flex items-center gap-4 text-gray-800">
                    <Briefcase size={28} />
                    <h3 className="text-2xl font-black tracking-tight uppercase italic">Datos Laborales</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Profesión / Ocupación</label>
                        <input
                            {...register("profession")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                            placeholder="Arquitecto / Freelancer"
                        />
                        {errors.profession && <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{errors.profession.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Ingreso Mensual (Bs)</label>
                        <input
                            type="number"
                            {...register("monthlyIncome", { valueAsNumber: true })}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                            placeholder="0.00"
                        />
                        {errors.monthlyIncome && <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{errors.monthlyIncome.message}</p>}
                    </div>
                </div>

                <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-4 text-gray-800">
                        <ShieldCheck size={28} />
                        <h3 className="text-2xl font-black tracking-tight uppercase italic">Garantía <span className="text-gray-300 text-sm font-medium">(Opcional)</span></h3>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Nombre del Garante</label>
                        <input
                            {...register("guarantorName")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                            placeholder="Nombre completo del garante"
                        />
                    </div>
                </div>
            </section>

            <div className="pt-6">
                <button
                    type="submit"
                    className="w-full bg-[#E84265] text-white py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-lg shadow-xl shadow-pink-100 hover:-translate-y-1 active:translate-y-0 transition-all font-sans"
                >
                    Guardar Perfil de Inquilino
                </button>
            </div>
        </form>
    )
}
