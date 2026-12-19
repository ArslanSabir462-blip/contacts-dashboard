import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// True only when both variables exist in your .env file.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

// When the variables are missing we export null instead of crashing the whole app,
// so the dashboard can show a clear "configure .env" message.
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
