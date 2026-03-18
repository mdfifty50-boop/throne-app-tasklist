import { createClient as createSupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey

const SCHEMA = 'app_77aa2d48_4c1'

export function createClient() {
  return createSupabaseClient(supabaseUrl, supabaseAnonKey, {
    db: { schema: SCHEMA },
  })
}

export function createServerClient() {
  return createSupabaseClient(supabaseUrl, supabaseServiceKey, {
    db: { schema: SCHEMA },
  })
}

export { SCHEMA }
