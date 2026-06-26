import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY

let supabase = null
let isConfigured = false

if (supabaseUrl && supabaseAnonKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey)
    isConfigured = true
  } catch (err) {
    console.error('Error al inicializar Supabase client:', err)
  }
}

export { supabase, isConfigured, supabaseUrl, supabaseAnonKey }
export default supabase