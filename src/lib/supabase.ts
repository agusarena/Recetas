/**
 * Cliente de Supabase SOLO para el servidor (Server Components / Route
 * Handlers). Con RLS activo, la anon key solo permite SELECT público;
 * toda escritura queda bloqueada (RLS + revoke en 0002).
 *
 * El cliente se crea una única vez por proceso y se reutiliza en todos
 * los pedidos (pooling de conexiones): fabricar uno por llamada abre
 * conexiones HTTP nuevas innecesarias contra Supabase.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** true si las variables de entorno de Supabase están presentes. */
export function supabaseConfigurado(): boolean {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  console.log('[supabase] supabaseConfigurado:', configured, {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL?.slice(0, 30),
    hasKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });
  return configured;
}

/**
 * Cliente de solo lectura, cacheado por proceso. Devuelve `null` cuando
 * falta configuración, para que la UI degrade con gracia en vez de
 * crashear. Si el entorno cambia (tests), se detecta en la siguiente llamada.
 */
let clienteCacheado: SupabaseClient | null = null;
let clienteCacheadoTimestamp = 0;

export function crearClienteSupabase(): SupabaseClient | null {
  // En tests, forzar recarga si han pasado más de 1 segundo (para detectar .env.local tardío)
  const now = Date.now();
  if (clienteCacheado && (now - clienteCacheadoTimestamp < 60000)) {
    return clienteCacheado;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  console.log('[supabase] crearClienteSupabase:', { url: url?.slice(0, 30), hasKey: !!anonKey, pid: process.pid });
  if (!url || !anonKey) {
    clienteCacheado = null;
    clienteCacheadoTimestamp = now;
    return null;
  }

  clienteCacheado = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  clienteCacheadoTimestamp = now;
  return clienteCacheado;
}
