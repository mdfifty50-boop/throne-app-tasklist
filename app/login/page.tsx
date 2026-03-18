'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.replace('/dashboard')
    })
  }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password })
      if (err) { setError('البريد الإلكتروني أو كلمة المرور غير صحيحة'); return }
      router.replace('/dashboard')
    } catch { setError('حدث خطأ. حاول مرة أخرى.') }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={onSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">تسجيل الدخول</h1>
        {error && <p className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">{error}</p>}
        <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={e => setEmail(e.target.value)} required className="w-full p-3 border rounded-lg" />
        <input type="password" placeholder="كلمة المرور" value={password} onChange={e => setPassword(e.target.value)} required className="w-full p-3 border rounded-lg" />
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'جاري التحميل...' : 'دخول'}
        </button>
        <p className="text-center text-sm text-gray-600">ليس لديك حساب؟ <Link href="/signup" className="text-blue-600 hover:underline">إنشاء حساب</Link></p>
      </form>
    </div>
  )
}
