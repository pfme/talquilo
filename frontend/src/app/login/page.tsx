"use client"
import { useState } from 'react'
import api from '@/lib/api/client'
import Navbar from '@/components/layout/Navbar'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: any) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const params = new URLSearchParams()
      params.append('username', form.username)
      params.append('password', form.password)
      const res = await api.post('/api/auth/login', params)
      localStorage.setItem('token', res.data.access_token)
      router.push('/dashboard')
    } catch (err: any) {
      if (!err.response) {
        setError("Error de red. No se pudo conectar con el servidor.")
      } else {
        const detail = err.response?.data?.detail
        const msg = typeof detail === 'string'
          ? detail
          : (typeof detail === 'object' ? JSON.stringify(detail) : "Email o contraseña incorrectos puej.")
        setError(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-white p-12 rounded-[3.5rem] shadow-2xl w-full max-w-md border border-gray-100">
          <h2 className="text-3xl font-black mb-2 text-center text-gray-800">Bienvenido puej ✌️</h2>
          <p className="text-gray-400 text-center mb-10 font-medium">Ingresá tus datos para continuar</p>

          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-sm font-bold mb-6 text-center border border-red-100">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-4">
            <input
              className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#E84265] transition-all"
              placeholder="Email"
              type="email"
              required
              onChange={e => setForm({ ...form, username: e.target.value })}
            />
            <input
              className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#E84265] transition-all"
              type="password"
              placeholder="Contraseña"
              required
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-[#E84265] text-white py-4 rounded-2xl font-bold shadow-lg shadow-pink-100 mt-8 mb-6 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>

          <div className="text-center">
            <p className="text-gray-400 text-sm font-medium">
              ¿No tenés cuenta?{' '}
              <Link href="/register" className="text-[#E84265] font-black hover:underline">
                Registrate aquí
              </Link>
            </p>
            <p className="mt-4 text-[10px] text-gray-300">
              API: {process.env.NEXT_PUBLIC_API_URL || 'Default (localhost:18080)'}
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
