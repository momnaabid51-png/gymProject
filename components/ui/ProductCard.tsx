import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice, exVat } from "@/lib/utils";

const badgeStyles: Record<string, string> = {
  POPULAR: "bg-brand-primary text-white",
  "ON SALE": "bg-green-600 text-white",
  NEW: "bg-brand-secondary text-white",
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden rounded-lg bg-gray-50"
      >
        {product.badges && product.badges.length > 0 && (
          <div className="absolute left-2 top-2 z-10 flex gap-1.5">
            {product.badges.map((b) => (
              <span
                key={b}
                className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${badgeStyles[b]}`}
              >
                {b}
              </span>
            ))}
          </div>
        )}
        {!product.inStock && (
          <div className="absolute right-2 top-2 z-10 grid h-14 w-14 place-items-center rounded-full bg-white/90 text-center text-[10px] font-bold uppercase leading-tight text-ink shadow">
            Out of Stock
          </div>
        )}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-bold uppercase leading-snug text-ink hover:text-brand-primary">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-bold text-brand-primary">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        <span className="text-xs text-gray-500">
          {formatPrice(exVat(product.price))} ex. VAT
        </span>
      </div>
    </div>
  );
}
