import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { createServerClient as createSSRClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { z } from 'zod'

const SCHEMA = 'app_77aa2d48_4c1'

async function getUserId() {
  const cookieStore = cookies()
  const supabase = createSSRClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    { db: { schema: SCHEMA }, cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )
  const { data: { user } } = await supabase.auth.getUser()
  return user?.id || null
}

export async function GET(req: NextRequest) {
  const userId = await getUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const page = parseInt(req.nextUrl.searchParams.get('page') || '1')
  const limit = Math.min(parseInt(req.nextUrl.searchParams.get('limit') || '20'), 100)
  const offset = (page - 1) * limit

  const sb = createServerClient()
  const { data, error } = await (sb as any).schema(SCHEMA).from('tasks')
    .select('*').eq('user_id', userId).order('created_at', { ascending: false }).range(offset, offset + limit - 1)

  if (error) return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  return NextResponse.json({ tasks: data })
}

const createSchema = z.object({
  title: z.string().min(1).max(500),
  description: z.string().max(2000).nullable().optional(),
  priority: z.number().int().min(0).max(2).optional(),
  category_id: z.string().uuid().nullable().optional(),
})

export async function POST(req: NextRequest) {
  const userId = await getUserId()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parsed = createSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'بيانات غير صالحة' }, { status: 400 })

  const sb = createServerClient()
  const { data, error } = await (sb as any).schema(SCHEMA).from('tasks')
    .insert({ ...parsed.data, user_id: userId }).select().single()

  if (error) return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  return NextResponse.json({ task: data }, { status: 201 })
}
