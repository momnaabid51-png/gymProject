"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

const COD_FEE = 20;

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "cod">("stripe");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postcode: "",
    country: "United States",
  });

  const shipping = subtotal >= 300 ? 0 : 15;
  const codFee = paymentMethod === "cod" ? COD_FEE : 0;
  const total = subtotal + shipping + codFee;

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload = {
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
      customer: form,
      shipping,
    };

    try {
      if (paymentMethod === "cod") {
        const res = await fetch("/api/checkout/cod", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, codFee: COD_FEE }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Order failed");
        clearCart();
        router.push(`/order-confirmation?order=${data.orderId}&method=cod`);
      } else {
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Checkout failed");
        if (data.url) {
          window.location.href = data.url;
        } else {
          // Stub mode: no Stripe credentials configured.
          clearCart();
          router.push(
            `/order-confirmation?order=${data.orderId ?? "STRIPE-DEMO"}&method=stripe`
          );
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-heading text-3xl font-bold uppercase text-ink">
          Your Cart is Empty
        </h1>
        <p className="mt-4 text-ink/60">Add some products before checking out.</p>
      </div>
    );
  }

  return (
    <div className="container-x py-12">
      <h1 className="font-heading text-3xl font-bold uppercase text-ink">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]"
      >
        <div className="space-y-6">
          <section>
            <h2 className="font-heading text-lg font-bold uppercase text-ink">
              Shipping Details
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Input label="Full name" value={form.name} onChange={(v) => update("name", v)} required />
              <Input label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} required />
              <Input label="Address" value={form.address} onChange={(v) => update("address", v)} required className="sm:col-span-2" />
              <Input label="City" value={form.city} onChange={(v) => update("city", v)} required />
              <Input label="Postcode" value={form.postcode} onChange={(v) => update("postcode", v)} required />
            </div>
          </section>

          <section>
            <h2 className="font-heading text-lg font-bold uppercase text-ink">
              Payment Method
            </h2>
            <div className="mt-4 space-y-3">
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-4 has-[:checked]:border-brand-primary">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "stripe"}
                  onChange={() => setPaymentMethod("stripe")}
                />
                <span className="text-sm font-semibold">Pay by Card (Stripe)</span>
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-4 has-[:checked]:border-brand-primary">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span className="text-sm font-semibold">
                  Cash on Delivery (+{formatPrice(COD_FEE)})
                </span>
              </label>
            </div>
          </section>

          {error && (
            <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">{error}</p>
          )}
        </div>

        <aside className="h-fit rounded-xl border border-gray-100 bg-gray-50/60 p-6">
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Order Summary
          </h2>
          <div className="mt-5 space-y-2 text-sm">
            {items.map((i) => (
              <div key={i.id} className="flex justify-between">
                <span className="text-ink/70">
                  {i.name} × {i.quantity}
                </span>
                <span>{formatPrice(i.price * i.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t border-gray-200 pt-4 text-sm">
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? "Free" : formatPrice(shipping)} />
            {codFee > 0 && <Row label="COD fee" value={formatPrice(codFee)} />}
            <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold">
              <span>Total</span>
              <span className="text-brand-primary">{formatPrice(total)}</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-6 w-full disabled:opacity-60"
          >
            {loading
              ? "Processing…"
              : paymentMethod === "cod"
                ? "Place Order"
                : "Pay Now"}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-wide text-ink/60">
        {label}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-primary"
      />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-ink/60">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
