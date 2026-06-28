"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { formatPrice, exVat } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import StarRating from "@/components/ui/StarRating";

function Accordion({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-ink"
      >
        {title}
        <span className="text-brand-primary">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="pb-4 text-sm text-ink/70">{children}</div>}
    </div>
  );
}

export default function ProductInfo({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (!product.inStock) return;
    addItem(
      {
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0],
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase leading-tight text-ink sm:text-3xl">
        {product.name}
      </h1>

      <div className="mt-3 flex items-center gap-3">
        <StarRating rating={product.rating} count={product.reviewCount} />
        <span
          className={`text-xs font-semibold ${
            product.inStock ? "text-green-600" : "text-red-500"
          }`}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      <div className="mt-5 flex items-baseline gap-3">
        <span className="text-3xl font-bold text-brand-primary">
          {formatPrice(product.price)}
        </span>
        {product.compareAtPrice && (
          <span className="text-lg text-gray-400 line-through">
            {formatPrice(product.compareAtPrice)}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-gray-500">
        {formatPrice(exVat(product.price))} ex. VAT
      </p>

      <p className="mt-5 text-ink/75">{product.description}</p>

      {/* Quantity + add to cart */}
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-pill border border-gray-200">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-4 py-2 text-lg text-ink"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-10 text-center text-sm font-semibold">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="px-4 py-2 text-lg text-ink"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          onClick={handleAdd}
          disabled={!product.inStock}
          className={`btn-primary flex-1 ${
            !product.inStock ? "cursor-not-allowed opacity-50" : ""
          }`}
        >
          {!product.inStock
            ? "Out of Stock"
            : added
              ? "Added to Cart ✓"
              : "Add to Cart"}
        </button>
      </div>

      {/* Trust line */}
      <div className="mt-6 grid grid-cols-3 gap-3 text-center text-[11px] font-semibold text-ink/70">
        <span>✓ Free delivery over $300</span>
        <span>✓ 1 year warranty</span>
        <span>✓ 30 day returns</span>
      </div>

      {/* Accordions */}
      <div className="mt-8">
        <Accordion title="Product Information" defaultOpen>
          <ul className="list-inside list-disc space-y-1">
            {product.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="Specifications">
          <dl className="grid grid-cols-2 gap-y-2">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-semibold text-ink">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Accordion>
        <Accordion title="Delivery Information">
          Free delivery on orders over $300. Standard delivery 3–5 working days.
          Cash on Delivery available for an additional $20.
        </Accordion>
        <Accordion title="Warranty & Returns">
          Every product comes with a 1 year minimum warranty and hassle-free 30
          day returns.
        </Accordion>
      </div>
    </div>
  );
}
