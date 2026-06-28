import { createClient } from "@supabase/supabase-js";

// Service-role client. Bypasses RLS — server-side only, never import in client code.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const serviceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? "placeholder-service-role-key";

export function createAdminClient() {
  return createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}

export const hasSupabaseCredentials = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
);
