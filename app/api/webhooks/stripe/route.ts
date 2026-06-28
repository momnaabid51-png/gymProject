import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createAdminClient, hasSupabaseCredentials } from "@/lib/supabase/admin";
import { sendOrderEmails } from "@/lib/email";

export async function POST(req: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { received: true, stub: true, note: "Stripe not configured" },
      { status: 200 }
    );
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event;
  try {
    const payload = await req.text();
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (err) {
    return NextResponse.json(
      { error: `Webhook signature verification failed: ${err}` },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as {
      id: string;
      amount_total: number | null;
      customer_details?: { email?: string | null; name?: string | null };
    };

    try {
      if (hasSupabaseCredentials) {
        const admin = createAdminClient();
        await admin.from("orders").insert({
          status: "processing",
          total_amount: (session.amount_total ?? 0) / 100,
          shipping_amount: 0,
          shipping_address: { payment_method: "stripe" },
          stripe_session_id: session.id,
        });
      }

      await sendOrderEmails({
        orderId: session.id,
        customerEmail: session.customer_details?.email ?? "",
        customerName: session.customer_details?.name ?? "Customer",
        items: [],
        total: (session.amount_total ?? 0) / 100,
        shippingAddress: "See Stripe dashboard",
        paymentMethod: "Card (Stripe)",
      });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Webhook handler failed" },
        { status: 500 }
      );
    }
  }

  return NextResponse.json({ received: true });
}
