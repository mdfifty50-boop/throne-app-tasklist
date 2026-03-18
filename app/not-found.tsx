import Link from 'next/link'
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
      <p className="text-gray-600 mb-8">الصفحة غير موجودة</p>
      <Link href="/" className="text-blue-600 hover:underline">العودة للرئيسية</Link>
    </div>
  )
}
