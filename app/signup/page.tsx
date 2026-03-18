'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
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
      const { data, error: err } = await supabase.auth.signUp({ email, password })
      if (err) { setError('فشل إنشاء الحساب. تأكد من بياناتك.'); return }
      if (data.user && !data.session) { setSuccess(true); return }
      router.replace('/dashboard')
    } catch { setError('حدث خطأ. حاول مرة أخرى.') }
    finally { setLoading(false) }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">
          <h1 className="text-2xl font-bold mb-4">تحقق من بريدك الإلكتروني</h1>
          <p className="text-gray-600">أرسلنا لك رابط تأكيد. يرجى فتح بريدك لتفعيل حسابك.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={onSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-center">إنشاء حساب</h1>
        {error && <p className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">{error}</p>}
        <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={e => setEmail(e.target.value)} required className="w-full p-3 border rounded-lg" />
        <input type="password" placeholder="كلمة المرور (6 أحرف على الأقل)" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} className="w-full p-3 border rounded-lg" />
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'جاري التحميل...' : 'إنشاء حساب'}
        </button>
        <p className="text-center text-sm text-gray-600">لديك حساب بالفعل؟ <Link href="/login" className="text-blue-600 hover:underline">تسجيل الدخول</Link></p>
      </form>
    </div>
  )
}
