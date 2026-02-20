"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Home, Trophy, Briefcase, Globe, UserPlus, LogIn } from 'lucide-react'

export default function Navbar() {
  const [isAuth, setIsAuth] = useState(false)

  useEffect(() => {
    setIsAuth(!!localStorage.getItem('token'))
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    window.location.href = '/'
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-50 font-sans">
      <nav className="max-w-7xl mx-auto px-6 h-[80px] flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform group">
          <div className="w-10 h-10 bg-[#E84265] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-pink-100 group-hover:rotate-6 transition-transform">T</div>
          <span className="text-2xl font-black text-[#E84265] tracking-tighter uppercase italic">T-ALQUILO</span>
        </Link>

        <ul className="hidden lg:flex gap-10 text-[11px] font-black uppercase tracking-[0.15em] text-gray-500">
          <NavLink href="/propiedades?tipo=hospedaje" icon={<Home size={16} />}>Hospedaje</NavLink>
          <NavLink href="/propiedades?tipo=cancha" icon={<Trophy size={16} />}>Canchas</NavLink>
          <NavLink href="/propiedades?tipo=oficina" icon={<Briefcase size={16} />}>Oficinas</NavLink>
          <NavLink href="/explorar" icon={<Globe size={16} />}>Explorar</NavLink>
        </ul>

        <div className="flex gap-4">
          {isAuth ? (
            <div className="flex items-center gap-6">
              <Link href="/dashboard" className="text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-[#E84265] transition-colors">
                Panel de Control
              </Link>
              <button
                onClick={handleLogout}
                className="px-6 py-3 text-[11px] font-black uppercase tracking-widest text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-all shadow-xl active:scale-95"
              >
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              <Link href="/login" className="px-6 py-3 text-[11px] font-black uppercase tracking-widest text-[#E84265] border-2 border-[#E84265] rounded-xl hover:bg-[#E84265] hover:text-white transition-all active:scale-95 flex items-center gap-2 group">
                <LogIn size={16} className="group-hover:-translate-x-1 transition-transform" />
                Iniciar Sesión
              </Link>
              <Link href="/register" className="px-6 py-3 text-[11px] font-black uppercase tracking-widest text-white bg-[#E84265] rounded-xl hover:bg-[#C73557] transition-all shadow-xl shadow-pink-100 active:scale-95 flex items-center gap-2 group">
                <UserPlus size={16} className="group-hover:scale-110 transition-transform" />
                Regístrate
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}

function NavLink({ href, icon, children }: { href: string, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="flex items-center gap-2 hover:text-[#E84265] transition-colors group">
        <span className="text-gray-300 group-hover:text-pink-400 transition-colors">{icon}</span>
        {children}
      </Link>
    </li>
  )
}
