'use client'
import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase'
import type { Task, Category } from '@/lib/types'
import { Plus, Trash2, Check, Circle } from 'lucide-react'

const PRIORITY_LABELS: Record<number, { label: string; color: string }> = {
  0: { label: 'عادي', color: 'bg-gray-100 text-gray-700' },
  1: { label: 'متوسط', color: 'bg-yellow-100 text-yellow-700' },
  2: { label: 'عالي', color: 'bg-red-100 text-red-700' },
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState(0)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const LIMIT = 20

  const fetchTasks = useCallback(async () => {
    try {
      const res = await fetch(`/api/tasks?page=${page}&limit=${LIMIT}`)
      if (res.status === 401) { window.location.href = '/login'; return }
      if (!res.ok) throw new Error()
      const data = await res.json()
      setTasks(data.tasks || [])
      setHasMore((data.tasks || []).length === LIMIT)
    } catch { setError('فشل تحميل المهام') }
    finally { setLoading(false) }
  }, [page])

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch('/api/categories?page=1&limit=50')
      if (res.ok) { const data = await res.json(); setCategories(data.categories || []) }
    } catch {}
  }, [])

  useEffect(() => { fetchTasks(); fetchCategories() }, [fetchTasks, fetchCategories])

  async function addTask(e: React.FormEvent) {
    e.preventDefault()
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description: description || null, priority }),
      })
      if (!res.ok) throw new Error()
      setTitle(''); setDescription(''); setPriority(0); setCategoryId(''); setShowAdd(false)
      fetchTasks()
    } catch { setError('فشل إضافة المهمة') }
  }

  async function toggleTask(id: string, completed: boolean) {
    try {
      await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed }),
      })
      fetchTasks()
    } catch {}
  }

  async function deleteTask(id: string) {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
      fetchTasks()
    } catch {}
  }

  if (loading) return (
    <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="bg-white rounded-lg p-4 animate-pulse"><div className="h-4 bg-gray-200 rounded w-3/4" /></div>)}</div>
  )

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">المهام</h1>
        <button onClick={() => setShowAdd(!showAdd)} className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"><Plus size={20} /></button>
      </div>

      {error && <p className="text-red-600 text-sm bg-red-50 p-2 rounded mb-4">{error}</p>}

      {showAdd && (
        <form onSubmit={addTask} className="bg-white p-4 rounded-xl shadow mb-6 space-y-3">
          <input placeholder="عنوان المهمة" value={title} onChange={e => setTitle(e.target.value)} required className="w-full p-3 border rounded-lg" />
          <textarea placeholder="وصف (اختياري)" value={description} onChange={e => setDescription(e.target.value)} className="w-full p-3 border rounded-lg" rows={2} />
          <div className="flex gap-3">
            <select value={priority} onChange={e => setPriority(Number(e.target.value))} className="flex-1 p-3 border rounded-lg">
              <option value={0}>عادي</option>
              <option value={1}>متوسط</option>
              <option value={2}>عالي</option>
            </select>
            <select value={categoryId} onChange={e => setCategoryId(e.target.value)} className="flex-1 p-3 border rounded-lg">
              <option value="">بدون تصنيف</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">إضافة</button>
        </form>
      )}

      {tasks.length === 0 ? (
        <p className="text-center text-gray-500 py-12">لا توجد مهام بعد. أضف مهمتك الأولى!</p>
      ) : (
        <div className="space-y-2">
          {tasks.map(task => (
            <div key={task.id} className={`bg-white p-4 rounded-xl shadow-sm flex items-start gap-3 ${task.completed ? 'opacity-60' : ''}`}>
              <button onClick={() => toggleTask(task.id, task.completed)} className="mt-1 shrink-0">
                {task.completed ? <Check size={20} className="text-green-600" /> : <Circle size={20} className="text-gray-400" />}
              </button>
              <div className="flex-1 min-w-0">
                <p className={`font-medium ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.title}</p>
                {task.description && <p className="text-sm text-gray-500 mt-1">{task.description}</p>}
                <div className="flex gap-2 mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${PRIORITY_LABELS[task.priority]?.color || PRIORITY_LABELS[0].color}`}>
                    {PRIORITY_LABELS[task.priority]?.label || 'عادي'}
                  </span>
                </div>
              </div>
              <button onClick={() => deleteTask(task.id)} className="text-gray-400 hover:text-red-600 shrink-0"><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
      )}

      {(page > 1 || hasMore) && (
        <div className="flex justify-center gap-4 mt-6">
          {page > 1 && <button onClick={() => setPage(p => p - 1)} className="text-blue-600 hover:underline">السابق</button>}
          {hasMore && <button onClick={() => setPage(p => p + 1)} className="text-blue-600 hover:underline">التالي</button>}
        </div>
      )}
    </div>
  )
}
