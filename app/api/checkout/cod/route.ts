import { NextResponse } from "next/server";
import { createAdminClient, hasSupabaseCredentials } from "@/lib/supabase/admin";
import { sendOrderEmails } from "@/lib/email";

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
    const customer = body.customer ?? {};
    const shipping: number = body.shipping ?? 0;
    const codFee: number = body.codFee ?? 20;

    if (items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const total = subtotal + shipping + codFee;
    const orderId = `COD-${Date.now()}`;

    const shippingAddress = {
      name: customer.name,
      address: customer.address,
      city: customer.city,
      postcode: customer.postcode,
      country: customer.country,
      payment_method: "cod",
      cod_fee: codFee,
    };

    // Persist to Supabase when configured (stub-safe otherwise).
    if (hasSupabaseCredentials) {
      const admin = createAdminClient();
      const { data: order, error } = await admin
        .from("orders")
        .insert({
          status: "pending",
          total_amount: total,
          shipping_amount: shipping,
          shipping_address: shippingAddress,
          stripe_session_id: orderId,
        })
        .select()
        .single();

      if (error) throw error;

      await admin.from("order_items").insert(
        items.map((i) => ({
          order_id: order.id,
          product_id: i.id,
          quantity: i.quantity,
          price_at_purchase: i.price,
        }))
      );
    }

    // Send confirmation emails (no-op in stub mode).
    await sendOrderEmails({
      orderId,
      customerEmail: customer.email ?? "",
      customerName: customer.name ?? "Customer",
      items,
      total,
      shippingAddress: `${customer.name}, ${customer.address}, ${customer.city} ${customer.postcode}, ${customer.country}`,
      paymentMethod: "Cash on Delivery",
    });

    return NextResponse.json({ orderId });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Order failed" },
      { status: 500 }
    );
  }
}
