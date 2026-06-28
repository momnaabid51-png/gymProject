import { createClient } from "@supabase/supabase-js";

// Browser Supabase client. Falls back to placeholder values so the app can
// build/run without live credentials (full-stack-with-stubs scope).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

export const supabase = createClient(url, anonKey);

export function createBrowserClient() {
  return createClient(url, anonKey);
}
