import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

export default function BestSellers() {
  const bestSellers = products.slice(0, 6);

  return (
    <section className="bg-gray-50/60 py-16">
      <div className="container-x">
        <h2 className="text-center font-heading text-3xl font-bold uppercase text-ink sm:text-h2">
          Shop Our Gym Best Sellers
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/shop" className="btn-secondary">
            Shop More
          </Link>
        </div>
      </div>
    </section>
  );
}
