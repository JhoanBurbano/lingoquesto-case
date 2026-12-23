import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/supabase'

// Sin variables la app sigue funcionando en modo demo; el login real mostrará un error claro.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://not-configured.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'not-configured'

if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
  console.warn('Supabase no está configurado: solo funcionará el modo demo.')
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
})

// Export Database type for use in other files
export type { Database }
