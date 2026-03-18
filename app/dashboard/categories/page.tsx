'use client'
import { useState, useEffect } from 'react'
import type { Category } from '@/lib/types'
import { Plus, Trash2 } from 'lucide-react'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [color, setColor] = useState('#3B82F6')
  const [error, setError] = useState('')

  async function fetchCategories() {
    try {
      const res = await fetch('/api/categories?page=1&limit=50')
      if (res.status === 401) { window.location.href = '/login'; return }
      if (!res.ok) throw new Error()
      const data = await res.json()
      setCategories(data.categories || [])
    } catch { setError('فشل تحميل التصنيفات') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchCategories() }, [])

  async function addCategory(e: React.FormEvent) {
    e.preventDefault()
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, color }),
      })
      if (!res.ok) throw new Error()
      setName(''); setColor('#3B82F6'); fetchCategories()
    } catch { setError('فشل إضافة التصنيف') }
  }

  async function deleteCategory(id: string) {
    try {
      await fetch(`/api/categories/${id}`, { method: 'DELETE' })
      fetchCategories()
    } catch {}
  }

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="bg-white rounded-lg p-4 animate-pulse"><div className="h-4 bg-gray-200 rounded w-1/2" /></div>)}</div>

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">التصنيفات</h1>
      {error && <p className="text-red-600 text-sm bg-red-50 p-2 rounded mb-4">{error}</p>}
      <form onSubmit={addCategory} className="bg-white p-4 rounded-xl shadow mb-6 flex gap-3">
        <input placeholder="اسم التصنيف" value={name} onChange={e => setName(e.target.value)} required className="flex-1 p-3 border rounded-lg" />
        <input type="color" value={color} onChange={e => setColor(e.target.value)} className="w-12 h-12 rounded cursor-pointer border-0" />
        <button type="submit" className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"><Plus size={20} /></button>
      </form>
      {categories.length === 0 ? (
        <p className="text-center text-gray-500 py-12">لا توجد تصنيفات بعد</p>
      ) : (
        <div className="space-y-2">
          {categories.map(cat => (
            <div key={cat.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-3">
              <div className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
              <span className="flex-1 font-medium">{cat.name}</span>
              <button onClick={() => deleteCategory(cat.id)} className="text-gray-400 hover:text-red-600"><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
