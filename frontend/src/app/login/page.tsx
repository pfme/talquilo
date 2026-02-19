"use client"
import { useState } from 'react'
import api from '@/lib/api/client'
import { toast } from 'sonner'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      // FastAPI OAuth2 espera un x-www-form-urlencoded o FormData con 'username'
      const params = new URLSearchParams()
      params.append('username', email)
      params.append('password', password)

      const { data } = await api.post('/api/auth/login', params, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      })
      
      localStorage.setItem('access_token', data.access_token)
      toast.success('¡Acceso concedido!')
      window.location.href = '/dashboard'
    } catch (error: any) {
      console.error(error)
      toast.error(error.response?.data?.detail || 'Credenciales incorrectas')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] p-4 font-sans">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-50">
        <h1 className="text-4xl font-black mb-2 text-center text-[#E84265] tracking-tighter">T-ALQUILO</h1>
        <p className="text-center text-gray-400 mb-10 text-sm font-medium">Ingresa a tu cuenta</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Email</label>
            <input 
              type="email" 
              required 
              placeholder="tu@email.com"
              className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 outline-none focus:border-[#E84265] focus:bg-white transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Contraseña</label>
            <input 
              type="password" 
              required 
              placeholder="••••••••"
              className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-4 outline-none focus:border-[#E84265] focus:bg-white transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#E84265] text-white font-bold py-4 rounded-2xl shadow-lg shadow-pink-200 hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? 'Verificando...' : 'Iniciar Sesión'}
          </button>
        </form>
      </div>
    </div>
  )
}
