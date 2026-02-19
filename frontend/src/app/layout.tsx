import './globals.css'
import { Toaster } from 'sonner'
import ChatWidget from '@/components/chat/ChatWidget'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {children}
        <ChatWidget />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}
