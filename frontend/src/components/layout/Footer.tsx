"use client"
import React from 'react'
import Link from 'next/link'
import { Facebook, Instagram, Twitter, Linkedin, MessageCircle } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-gray-300 pt-20 pb-10 font-sans">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand */}
                <div className="space-y-6">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-[#E84265] rounded-xl flex items-center justify-center text-white font-bold text-xl">T</div>
                        <span className="text-2xl font-black text-white tracking-tighter">T-ALQUILO</span>
                    </Link>
                    <p className="text-sm leading-relaxed text-gray-400 font-medium">
                        La plataforma líder en Bolivia para alquileres de espacios. Encuentra tu lugar perfecto, ya sea para vivir, trabajar o divertirte.
                    </p>
                    <div className="flex gap-3">
                        <SocialIcon icon={<Facebook size={18} />} color="hover:bg-blue-600" />
                        <SocialIcon icon={<Instagram size={18} />} color="hover:bg-pink-600" />
                        <SocialIcon icon={<Twitter size={18} />} color="hover:bg-sky-500" />
                        <SocialIcon icon={<Linkedin size={18} />} color="hover:bg-blue-700" />
                    </div>
                </div>

                {/* Explore */}
                <div>
                    <FooterHeading>Explorar</FooterHeading>
                    <ul className="space-y-3">
                        <FooterLink href="/propiedades?tipo=hospedaje">Hospedaje</FooterLink>
                        <FooterLink href="/propiedades?tipo=cancha">Canchas Deportivas</FooterLink>
                        <FooterLink href="/propiedades?tipo=oficina">Oficinas</FooterLink>
                        <FooterLink href="/explorar">Explorar Mapa</FooterLink>
                    </ul>
                </div>

                {/* Hosts */}
                <div>
                    <FooterHeading>Anfitriones</FooterHeading>
                    <ul className="space-y-3">
                        <FooterLink href="/publicar">Publicar mi Espacio</FooterLink>
                        <FooterLink href="/dashboard">Dashboard</FooterLink>
                        <FooterLink href="/guia">Guía del Anfitrión</FooterLink>
                        <FooterLink href="/seguro">Centro de Seguridad</FooterLink>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <FooterHeading>Empresa</FooterHeading>
                    <ul className="space-y-3">
                        <FooterLink href="/nosotros">Sobre Nosotros</FooterLink>
                        <FooterLink href="/contacto">Contacto</FooterLink>
                        <FooterLink href="/terminos">Términos y Condiciones</FooterLink>
                        <FooterLink href="/privacidad">Privacidad</FooterLink>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-16 mt-16 border-t border-gray-800 text-center">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                    © {new Date().getFullYear()} T-Alquilo Bolivia. Todos los derechos reservados.
                </p>
            </div>

            {/* Floating Chat Mockup */}
            <button className="fixed bottom-8 right-8 w-14 h-14 bg-[#E84265] text-white rounded-full flex items-center justify-center shadow-xl shadow-pink-200 hover:scale-110 active:scale-95 transition-all z-50">
                <MessageCircle size={28} />
            </button>
        </footer>
    )
}

function FooterHeading({ children }: { children: React.ReactNode }) {
    return (
        <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8 italic">
            {children}
        </h4>
    )
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <li>
            <Link href={href} className="text-sm font-bold text-gray-400 hover:text-[#E84265] transition-colors">
                {children}
            </Link>
        </li>
    )
}

function SocialIcon({ icon, color }: { icon: React.ReactNode, color: string }) {
    return (
        <button className={`w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center transition-all ${color} hover:text-white`}>
            {icon}
        </button>
    )
}
