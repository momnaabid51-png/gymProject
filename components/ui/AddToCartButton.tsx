"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

export default function AddToCartButton({
  product,
  quantity = 1,
  className = "btn-primary w-full",
  label = "Add to Cart",
}: {
  product: Product;
  quantity?: number;
  className?: string;
  label?: string;
}) {
  const { addItem } = useCart();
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
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={!product.inStock}
      className={`${className} ${!product.inStock ? "cursor-not-allowed opacity-50" : ""}`}
    >
      {!product.inStock ? "Out of Stock" : added ? "Added ✓" : label}
    </button>
  );
}
