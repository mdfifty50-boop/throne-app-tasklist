'use client'
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h2 className="text-xl font-bold mb-4">حدث خطأ غير متوقع</h2>
      <button onClick={reset} className="bg-blue-600 text-white px-4 py-2 rounded">حاول مرة أخرى</button>
    </div>
  )
}
