import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 h-[70px] flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-[var(--primary)] rounded-lg flex items-center justify-center text-white font-bold">T</div>
          <span className="text-xl font-bold text-[var(--primary)] tracking-tight">T-ALQUILO</span>
        </Link>
        
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li><Link href="/properties?tipo=hospedaje" className="hover:text-[var(--primary)] transition-colors">Hospedaje</Link></li>
          <li><Link href="/properties?tipo=cancha" className="hover:text-[var(--primary)] transition-colors">Canchas</Link></li>
          <li><Link href="/properties?tipo=oficina" className="hover:text-[var(--primary)] transition-colors">Oficinas</Link></li>
        </ul>

        <div className="flex gap-4">
          <Link href="/login" className="px-4 py-2 text-sm font-semibold text-[var(--primary)] border-2 border-[var(--primary)] rounded-lg hover:bg-[var(--primary)] hover:text-white transition-all">
            Iniciar Sesión
          </Link>
        </div>
      </nav>
    </header>
  )
}
