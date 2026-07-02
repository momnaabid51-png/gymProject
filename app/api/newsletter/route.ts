import { NextResponse } from "next/server";
import { createAdminClient, hasSupabaseCredentials } from "@/lib/supabase/admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Enter a valid email address" }, { status: 400 });
    }

    if (hasSupabaseCredentials) {
      const admin = createAdminClient();
      const { error } = await admin
        .from("newsletter_subscribers")
        .upsert({ email }, { onConflict: "email" });

      if (error) {
        return NextResponse.json({ error: "Could not save subscription" }, { status: 500 });
      }
    }

    return NextResponse.json({ subscribed: true });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
