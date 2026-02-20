"use client"
import { useState } from 'react'
import api from '@/lib/api/client'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { useRouter } from 'next/navigation'

export default function Register() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '', full_name: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: any) => {
    e.preventDefault()
    setError('')

    if (form.password.length < 8) {
      return setError("La contraseña debe tener al menos 8 caracteres puej.")
    }

    setLoading(true)
    try {
      await api.post('/api/auth/register', {
        ...form,
        role: 'inquilino'
      })
      alert("¡Cuenta creada con éxito! Ahora ya podés entrar.")
      router.push('/login')
    } catch (err: any) {
      if (!err.response) {
        setError("Error de red. Verificá tu conexión o si el sitio es seguro (HTTPS).")
      } else {
        const detail = err.response?.data?.detail
        const msg = typeof detail === 'string'
          ? detail
          : (typeof detail === 'object' ? JSON.stringify(detail) : "Error al crear cuenta. Intentá de nuevo.")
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
        <div className="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
          <h1 className="text-3xl font-black text-[#E84265] mb-2 text-center">Registrarme</h1>
          <p className="text-gray-400 text-center mb-8 font-medium">Unite a la comunidad de T-Alquilo</p>

          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-sm font-bold mb-6 text-center border border-red-100">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <input
              className="w-full p-4 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-[#E84265] transition-all"
              placeholder="Nombre Completo"
              required
              onChange={e => setForm({ ...form, full_name: e.target.value })}
            />
            <input
              className="w-full p-4 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-[#E84265] transition-all"
              placeholder="Correo electrónico"
              type="email"
              required
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <input
              className="w-full p-4 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-[#E84265] transition-all"
              placeholder="Contraseña (mín. 8 caracteres)"
              type="password"
              required
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
            <button
              disabled={loading}
              className="w-full bg-[#E84265] text-white py-4 rounded-2xl font-bold shadow-lg shadow-pink-100 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm font-medium">
              ¿Ya tenés cuenta?{' '}
              <Link href="/login" className="text-[#E84265] font-black hover:underline">
                Iniciá sesión
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
