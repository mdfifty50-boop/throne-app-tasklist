'use client'
export default function DashboardError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center p-12">
      <h2 className="text-xl font-bold mb-4">حدث خطأ</h2>
      <button onClick={reset} className="bg-blue-600 text-white px-4 py-2 rounded">حاول مرة أخرى</button>
    </div>
  )
}
