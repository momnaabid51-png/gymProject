import Link from "next/link";

export const metadata = {
  title: "Order Confirmed — Sabna Gym",
};

export default function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: { order?: string; method?: string };
}) {
  const orderId = searchParams.order ?? "—";
  const method = searchParams.method === "cod" ? "Cash on Delivery" : "Card (Stripe)";

  return (
    <div className="container-x py-24 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-primary text-white">
        <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
        </svg>
      </div>
      <h1 className="mt-6 font-heading text-3xl font-bold uppercase text-ink">
        Thank You for Your Order!
      </h1>
      <p className="mt-4 text-ink/70">
        Your order <strong className="text-ink">#{orderId}</strong> has been
        placed successfully.
      </p>
      <p className="mt-1 text-sm text-ink/60">Payment method: {method}</p>
      <p className="mx-auto mt-4 max-w-md text-sm text-ink/60">
        A confirmation email is on its way (when email is configured). We&apos;ll
        let you know as soon as your order ships.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/shop" className="btn-primary">
          Continue Shopping
        </Link>
        <Link href="/account" className="btn-secondary">
          View Account
        </Link>
      </div>
    </div>
  );
}
