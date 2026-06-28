import { NextResponse } from "next/server";
import { createAdminClient, hasSupabaseCredentials } from "@/lib/supabase/admin";
import { categories as staticCategories } from "@/data/products";

export async function GET() {
  if (!hasSupabaseCredentials) {
    return NextResponse.json({ categories: staticCategories, source: "static" });
  }
  const admin = createAdminClient();
  const { data, error } = await admin.from("categories").select("*");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ categories: data, source: "supabase" });
}
