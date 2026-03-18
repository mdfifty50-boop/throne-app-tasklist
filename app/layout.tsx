import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'قائمة المهام - Tasklist',
  description: 'قائمة مهام بسيطة للمحترفين في دول الخليج',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50 text-gray-900 min-h-screen">{children}</body>
    </html>
  )
}
