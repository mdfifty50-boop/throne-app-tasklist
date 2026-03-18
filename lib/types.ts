export interface Task {
  id: string
  user_id: string
  title: string
  description: string | null
  completed: boolean
  priority: number
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  user_id: string
  name: string
  color: string
  created_at: string
}
