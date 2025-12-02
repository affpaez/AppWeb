import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan variables de entorno de Supabase');
}

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});

export const PRODUCTOS_BUCKET = 'productos';

/**
 * Autenticar con el token JWT de tu backend
 */
export const setSupabaseAuth = (accessToken: string) => {
  supabase.auth.setSession({
    access_token: accessToken,
    refresh_token: '', // No es necesario para solo storage
  });
};