import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4">قائمة المهام</h1>
      <p className="text-gray-600 mb-8 text-center max-w-md">أداة بسيطة وفعالة لإدارة مهامك اليومية</p>
      <div className="flex gap-4">
        <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">تسجيل الدخول</Link>
        <Link href="/signup" className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50">إنشاء حساب</Link>
      </div>
    </div>
  )
}
