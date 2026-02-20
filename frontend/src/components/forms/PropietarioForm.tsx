"use client"
import React, { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { User, CreditCard, Building, Plus, Trash2, CheckCircle } from 'lucide-react'

const ownerSchema = z.object({
    fullName: z.string().min(5, "El nombre completo es muy corto"),
    ci: z.string().min(7, "CI inválido"),
    phone: z.string().min(8, "Teléfono inválido"),
    email: z.string().email("Email inválido"),
    bank: z.string().optional(),
    accountNumber: z.string().optional(),
    properties: z.array(z.object({
        type: z.string().min(1, "Selecciona un tipo"),
        address: z.string().min(10, "La dirección debe ser detallada"),
        price: z.number().min(100, "El precio debe ser mayor a 100")
    })).optional()
})

type OwnerFormValues = z.infer<typeof ownerSchema>

export default function PropietarioForm() {
    const [submitted, setSubmitted] = useState(false)
    const { register, control, handleSubmit, formState: { errors } } = useForm<OwnerFormValues>({
        resolver: zodResolver(ownerSchema),
        defaultValues: {
            properties: []
        }
    })

    const { fields, append, remove } = useFieldArray({
        control,
        name: "properties"
    })

    const onSubmit = (data: OwnerFormValues) => {
        console.log("Owner Data:", data)
        setSubmitted(true)
    }

    if (submitted) {
        return (
            <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-pink-50 text-center space-y-6 animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle size={40} />
                </div>
                <h2 className="text-3xl font-black text-gray-800 tracking-tighter uppercase italic">¡Registro Exitoso!</h2>
                <p className="text-gray-400 font-medium">Hemos recibido tus datos de propietario. Nuestro equipo verificará la información y te notificaremos pronto.</p>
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
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Teléfono</label>
                        <input
                            {...register("phone")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                            placeholder="+591 70000000"
                        />
                        {errors.phone && <p className="text-red-500 text-[10px] font-bold uppercase ml-1">{errors.phone.message}</p>}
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
                </div>
            </section>

            {/* Banking Info */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
                <div className="flex items-center gap-4 text-gray-800">
                    <CreditCard size={28} />
                    <h3 className="text-2xl font-black tracking-tight uppercase italic">Datos Bancarios <span className="text-gray-300 text-sm font-medium">(Opcional)</span></h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Banco</label>
                        <select
                            {...register("bank")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                        >
                            <option value="">Selecciona Banco</option>
                            <option value="bnb">BNB</option>
                            <option value="mercantil">Banco Mercantil Santa Cruz</option>
                            <option value="union">Banco Unión</option>
                            <option value="ganadero">Banco Ganadero</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Número de Cuenta</label>
                        <input
                            {...register("accountNumber")}
                            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-medium"
                            placeholder="000-000000"
                        />
                    </div>
                </div>
            </section>

            {/* Dynamic Properties Section */}
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-gray-800">
                        <Building size={28} />
                        <h3 className="text-2xl font-black tracking-tight uppercase italic">Tus Propiedades</h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => append({ type: '', address: '', price: 0 })}
                        className="bg-[#E84265] text-white p-3 rounded-xl shadow-lg shadow-pink-100 hover:scale-110 active:scale-95 transition-all"
                    >
                        <Plus size={24} />
                    </button>
                </div>

                {fields.length === 0 && (
                    <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-[2rem]">
                        <p className="text-gray-400 font-bold">No has añadido propiedades todavía.</p>
                        <button
                            type="button"
                            onClick={() => append({ type: 'Departamento', address: '', price: 3000 })}
                            className="text-[#E84265] font-black uppercase tracking-widest text-xs mt-2 hover:underline"
                        >
                            + Añadir mi primera propiedad
                        </button>
                    </div>
                )}

                <div className="space-y-6">
                    {fields.map((field, index) => (
                        <div key={field.id} className="p-8 rounded-[2rem] bg-gray-50/50 border border-gray-50 space-y-6 relative animate-in slide-in-from-right-4 duration-300">
                            <button
                                type="button"
                                onClick={() => remove(index)}
                                className="absolute top-6 right-6 text-gray-300 hover:text-red-500 transition-colors"
                            >
                                <Trash2 size={20} />
                            </button>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Tipo de Inmueble</label>
                                    <select
                                        {...register(`properties.${index}.type` as const)}
                                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-bold text-sm"
                                    >
                                        <option value="Departamento">Departamento</option>
                                        <option value="Casa">Casa</option>
                                        <option value="Cancha">Cancha</option>
                                        <option value="Oficina">Oficina</option>
                                    </select>
                                </div>
                                <div className="md:col-span-1 space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Precio Mensual (Bs)</label>
                                    <input
                                        type="number"
                                        {...register(`properties.${index}.price` as const, { valueAsNumber: true })}
                                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-bold text-sm"
                                    />
                                </div>
                                <div className="md:col-span-1 space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Dirección Exacta</label>
                                    <input
                                        {...register(`properties.${index}.address` as const)}
                                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-100 focus:border-[#E84265] focus:outline-none transition-all font-bold text-sm"
                                        placeholder="Barrio, Calle, Nro..."
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="pt-6">
                <button
                    type="submit"
                    className="w-full bg-[#E84265] text-white py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-lg shadow-xl shadow-pink-100 hover:-translate-y-1 active:translate-y-0 transition-all"
                >
                    Guardar Perfil de Propietario
                </button>
            </div>
        </form>
    )
}
