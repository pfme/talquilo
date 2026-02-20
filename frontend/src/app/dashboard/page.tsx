"use client"
import { useEffect, useState } from 'react'
import api from '@/lib/api/client'
import Navbar from '@/components/layout/Navbar'
import { useRouter } from 'next/navigation'
import PropietarioView from '@/components/dashboard/PropietarioView'
import InquilinoView from '@/components/dashboard/InquilinoView'
import { LayoutDashboard, UserCircle, LogOut } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/login')
      return
    }

    api.get('/api/users/me')
      .then(res => {
        setUser(res.data)
        setLoading(false)
      })
      .catch((err: any) => {
        console.error(err)
        localStorage.removeItem('token')
        router.push('/login')
      })
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('token')
    router.push('/login')
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-[#E84265] rounded-full animate-spin"></div>
          <div className="font-black text-[#E84265] uppercase tracking-widest text-xs">Cargando T-Alquilo...</div>
        </div>
      </div>
    </div>
  )

  // Mocking role if not in user object for immediate testing
  const userRole = user?.role || 'propietario' // fallback for demo

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col font-sans">
      <Navbar />

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Sidebar Nav */}
        <aside className="w-full lg:w-72 bg-white border-r border-gray-100 p-8 hidden lg:flex flex-col gap-10">
          <div className="space-y-2">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-4">Menu Principal</h3>
            <nav className="space-y-1">
              <SidebarLink icon={<LayoutDashboard size={20} />} label="Dashboard" active />
              <SidebarLink icon={<UserCircle size={20} />} label="Mi Perfil" />
            </nav>
          </div>

          <div className="mt-auto">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-400 font-bold hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
            >
              <LogOut size={20} />
              Cerrar Sesión
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-10">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-4xl font-black text-gray-800 tracking-tighter">
                  {userRole === 'propietario' ? 'Panel de Propietario' : 'Mi Alquiler'}
                </h1>
                <p className="text-gray-400 font-medium mt-1">
                  Bienvenido de nuevo, <span className="text-[#E84265] font-bold">{user?.full_name?.split(' ')[0]}</span> 👋
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="px-4 py-2 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${userRole === 'propietario' ? 'bg-[#E84265]' : 'bg-green-500'}`}></div>
                  <span className="text-xs font-black uppercase tracking-widest text-gray-600 italic">
                    {userRole === 'propietario' ? 'PROPIETARIO' : 'INQUILINO'}
                  </span>
                </div>
              </div>
            </header>

            {/* View Switcher */}
            {userRole === 'propietario' ? <PropietarioView /> : <InquilinoView />}
          </div>
        </main>
      </div>
    </div>
  )
}

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`flex items-center gap-3 px-4 py-3 w-full text-left font-bold rounded-2xl transition-all ${active
      ? 'bg-pink-50 text-[#E84265]'
      : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
      }`}>
      {icon}
      {label}
    </button>
  )
}
