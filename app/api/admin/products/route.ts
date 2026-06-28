import { NextResponse } from "next/server";
import { createAdminClient, hasSupabaseCredentials } from "@/lib/supabase/admin";
import { products as staticProducts } from "@/data/products";

export async function GET() {
  if (!hasSupabaseCredentials) {
    return NextResponse.json({ products: staticProducts, source: "static" });
  }
  const admin = createAdminClient();
  const { data, error } = await admin.from("products").select("*");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ products: data, source: "supabase" });
}

export async function POST(req: Request) {
  if (!hasSupabaseCredentials) {
    return NextResponse.json(
      { error: "Supabase not configured (stub mode)" },
      { status: 503 }
    );
  }
  const body = await req.json();
  const admin = createAdminClient();
  const { data, error } = await admin.from("products").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ product: data });
}

export async function PUT(req: Request) {
  if (!hasSupabaseCredentials) {
    return NextResponse.json(
      { error: "Supabase not configured (stub mode)" },
      { status: 503 }
    );
  }
  const body = await req.json();
  const { id, ...updates } = body;
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ product: data });
}

export async function DELETE(req: Request) {
  if (!hasSupabaseCredentials) {
    return NextResponse.json(
      { error: "Supabase not configured (stub mode)" },
      { status: 503 }
    );
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const admin = createAdminClient();
  const { error } = await admin.from("products").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
