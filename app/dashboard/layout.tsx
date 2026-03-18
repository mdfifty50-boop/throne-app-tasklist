'use client'
import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { Menu, X, CheckSquare, FolderOpen, LogOut } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'المهام', icon: CheckSquare },
  { href: '/dashboard/categories', label: 'التصنيفات', icon: FolderOpen },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()

  async function logout() {
    await supabase.auth.signOut()
    router.replace('/login')
  }

  const NavContent = () => (
    <>
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold">قائمة المهام</h2>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(item => (
          <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${pathname === item.href ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-100'}`}>
            <item.icon size={20} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t">
        <button onClick={logout} className="flex items-center gap-3 p-3 rounded-lg w-full text-red-600 hover:bg-red-50 transition">
          <LogOut size={20} />
          <span>تسجيل خروج</span>
        </button>
      </div>
    </>
  )

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-l shadow-sm">
        <NavContent />
      </aside>
      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMenuOpen(false)} />
          <aside className="absolute right-0 top-0 bottom-0 w-64 bg-white flex flex-col shadow-xl">
            <button onClick={() => setMenuOpen(false)} className="absolute left-4 top-4"><X size={24} /></button>
            <NavContent />
          </aside>
        </div>
      )}
      <main className="flex-1 bg-gray-50">
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b">
          <h1 className="text-lg font-bold">قائمة المهام</h1>
          <button onClick={() => setMenuOpen(true)}><Menu size={24} /></button>
        </header>
        <div className="p-4 md:p-8">{children}</div>
      </main>
    </div>
  )
}
