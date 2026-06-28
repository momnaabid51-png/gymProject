import { NextResponse } from "next/server";
import { createAdminClient, hasSupabaseCredentials } from "@/lib/supabase/admin";

export async function GET() {
  if (!hasSupabaseCredentials) {
    return NextResponse.json({ orders: [], source: "stub" });
  }
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ orders: data, source: "supabase" });
}

export async function PUT(req: Request) {
  if (!hasSupabaseCredentials) {
    return NextResponse.json(
      { error: "Supabase not configured (stub mode)" },
      { status: 503 }
    );
  }
  const { id, status } = await req.json();
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ order: data });
}
