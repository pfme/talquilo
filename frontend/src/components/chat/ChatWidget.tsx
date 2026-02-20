"use client"
import { useState } from 'react'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)

  const [message, setMessage] = useState('')

  const handleSend = () => {
    if (!message.trim()) return
    alert("¡Mensaje enviado puej! Te responderemos pronto.")
    setMessage('')
  }

  return (
    <div className="fixed bottom-6 left-6 z-[9999]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-[#E84265] rounded-full shadow-2xl flex items-center justify-center text-white text-2xl hover:scale-110 transition-transform"
      >
        {isOpen ? '×' : '💬'}
      </button>

      {isOpen && (
        <div className="absolute bottom-20 left-0 w-80 h-[450px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100 animate-in slide-in-from-bottom-5">
          <div className="p-4 bg-gradient-to-r from-[#E84265] to-[#FF5A7E] text-white font-bold text-sm">
            Asistente T-ALQUILO
          </div>
          <div className="flex-1 p-4 bg-gray-50 overflow-y-auto text-sm">
            <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm mb-2 max-w-[85%]">
              ¡Hola! 🇧🇴 ¿En qué puedo ayudarte hoy?
            </div>
          </div>
          <div className="p-3 border-t flex gap-2">
            <input
              type="text"
              placeholder="Escribe..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 text-sm outline-none"
            />
            <button onClick={handleSend} className="text-[#E84265] font-bold">Enviar</button>
          </div>
        </div>
      )}
    </div>
  )
}
