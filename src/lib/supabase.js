import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env')
}

/**
 * Supabase client for the browser. Uses env vars so credentials stay out of source.
 * In Vite, only variables prefixed with VITE_ are exposed to the client.
 */
export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '')
