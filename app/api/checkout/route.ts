import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

type CheckoutItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const items: CheckoutItem[] = body.items ?? [];
    const shipping: number = body.shipping ?? 0;

    if (items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

    // Stub mode: no Stripe key configured — return a demo order so the flow works.
    if (!stripe) {
      return NextResponse.json({
        url: null,
        orderId: `STRIPE-DEMO-${Date.now()}`,
        stub: true,
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        ...items.map((i) => ({
          quantity: i.quantity,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(i.price * 100),
            product_data: { name: i.name },
          },
        })),
        ...(shipping > 0
          ? [
              {
                quantity: 1,
                price_data: {
                  currency: "usd" as const,
                  unit_amount: Math.round(shipping * 100),
                  product_data: { name: "Shipping" },
                },
              },
            ]
          : []),
      ],
      success_url: `${siteUrl}/order-confirmation?order={CHECKOUT_SESSION_ID}&method=stripe`,
      cancel_url: `${siteUrl}/cart`,
    });

    return NextResponse.json({ url: session.url, orderId: session.id });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Checkout failed" },
      { status: 500 }
    );
  }
}
