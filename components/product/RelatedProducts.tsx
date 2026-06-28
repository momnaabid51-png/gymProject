import ProductCard from "@/components/ui/ProductCard";
import type { Product } from "@/data/products";

export default function RelatedProducts({
  products,
}: {
  products: Product[];
}) {
  if (products.length === 0) return null;
  return (
    <section className="container-x py-16">
      <h2 className="text-center font-heading text-3xl font-bold uppercase text-ink sm:text-h2">
        You Might Also Like
      </h2>
      <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
