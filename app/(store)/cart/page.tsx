"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-heading text-3xl font-bold uppercase text-ink">
          Your Cart is Empty
        </h1>
        <p className="mt-4 text-ink/60">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link href="/shop" className="btn-primary mt-8">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-12">
      <h1 className="font-heading text-3xl font-bold uppercase text-ink">
        Your Cart
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="divide-y divide-gray-100">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 py-5">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-contain p-2"
                />
              </div>
              <div className="flex flex-1 flex-col">
                <Link
                  href={`/products/${item.slug}`}
                  className="text-sm font-bold uppercase text-ink hover:text-brand-primary"
                >
                  {item.name}
                </Link>
                <span className="mt-1 text-sm text-brand-primary">
                  {formatPrice(item.price)}
                </span>
                <div className="mt-auto flex items-center gap-4">
                  <div className="flex items-center rounded-pill border border-gray-200">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="px-3 py-1 text-ink"
                      aria-label="Decrease"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="px-3 py-1 text-ink"
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-xs font-semibold text-gray-400 hover:text-red-500"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-sm font-bold text-ink">
                {formatPrice(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-xl border border-gray-100 bg-gray-50/60 p-6">
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Order Summary
          </h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-ink/60">Subtotal</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/60">Shipping</span>
              <span className="font-semibold">
                {subtotal >= 300 ? "Free" : formatPrice(15)}
              </span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-3 text-base">
              <span className="font-bold">Total</span>
              <span className="font-bold text-brand-primary">
                {formatPrice(subtotal + (subtotal >= 300 ? 0 : 15))}
              </span>
            </div>
          </div>
          <Link href="/checkout" className="btn-primary mt-6 w-full">
            Checkout
          </Link>
          <Link
            href="/shop"
            className="mt-3 block text-center text-sm text-ink/60 hover:text-brand-primary"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
