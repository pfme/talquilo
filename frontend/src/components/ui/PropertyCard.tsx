"use client"
import React from 'react'
import { MapPin, Star } from 'lucide-react'
import Link from 'next/link'

interface PropertyCardProps {
    id: string
    title: string
    type: string
    price: number | null
    unit: string
    location: string
    rating: number
    image: string
}

export default function PropertyCard({ id, title, type, price, unit, location, rating, image }: PropertyCardProps) {
    return (
        <Link href={`/propiedades/${id}`} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 border border-gray-100 flex flex-col">
            <div className="relative h-56 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-800 shadow-sm">
                    {type}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-black text-gray-800 tracking-tighter mb-2 group-hover:text-[#E84265] transition-colors line-clamp-1">
                    {title}
                </h3>

                <div className="flex items-center gap-1 text-gray-400 text-xs font-bold mb-4">
                    <MapPin size={14} className="text-gray-300" />
                    {location}
                </div>

                <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-end">
                    <div>
                        {price ? (
                            <p className="text-2xl font-black text-[#E84265] tracking-tight">
                                Bs {price} <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-1">/{unit}</span>
                            </p>
                        ) : (
                            <p className="text-xl font-black text-gray-400 tracking-tighter uppercase italic">Consultar</p>
                        )}
                    </div>

                    <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                        <Star size={14} className="fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-black text-yellow-700">{rating}</span>
                    </div>
                </div>
            </div>
        </Link>
    )
}
