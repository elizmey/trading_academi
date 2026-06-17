// @ts-nocheck
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

let supabaseInstance = null

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Faltan las variables de entorno de Supabase VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY.')

  supabaseInstance = new Proxy({}, {
    get(target, prop) {
      if (prop === 'auth') {
        return {
          onAuthStateChange: (cb) => ({ data: { subscription: { unsubscribe: () => {} } } }),
          getUser: async () => ({ data: { user: null }, error: null }),
          signInWithPassword: async () => { throw new Error('Configura las variables de entorno VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env local para conectar con tu base de datos.') },
          signUp: async () => { throw new Error('Configura las variables de entorno VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env local para conectar con tu base de datos.') },
          signOut: async () => {}
        }
      }
      return () => {
        throw new Error('Configura las variables de entorno VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en tu archivo .env local para conectar con tu base de datos.')
      }
    }
  })
} else {
  try {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey)
  } catch (err) {
    console.error('Error al inicializar Supabase client:', err)
  }
}

export const supabase = supabaseInstance
