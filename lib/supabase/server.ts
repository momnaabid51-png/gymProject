import { createClient } from "@supabase/supabase-js";

// Server-side Supabase client (anon key, read-only public data).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

export function createServerClient() {
  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}
