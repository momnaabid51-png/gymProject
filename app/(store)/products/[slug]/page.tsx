import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getProductBySlug,
  getRelatedProducts,
  getCategoryName,
  products,
} from "@/data/products";
import Gallery from "@/components/product/Gallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductReviews from "@/components/product/ProductReviews";
import RelatedProducts from "@/components/product/RelatedProducts";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  return {
    title: product ? `${product.name} — Sabna Gym` : "Product — Sabna Gym",
    description: product?.description,
  };
}

const highlights = [
  {
    title: "Prepare",
    body: "Clear and prep your training area so your new kit has a clean, level base.",
  },
  {
    title: "Built to Last",
    body: "Commercial-grade materials tested in real gyms, session after session.",
  },
  {
    title: "Connect",
    body: "Modular and compatible with the rest of the Sabna Gym range.",
  },
  {
    title: "Secure",
    body: "Stable, safe and reliable under heavy daily use.",
  },
];

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <>
      <div className="container-x py-8">
        <nav className="text-xs uppercase tracking-wide text-gray-400">
          <Link href="/" className="hover:text-brand-primary">
            Home
          </Link>{" "}
          /{" "}
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-brand-primary"
          >
            {getCategoryName(product.category)}
          </Link>{" "}
          / <span className="text-ink">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <Gallery images={product.images} name={product.name} />
          <ProductInfo product={product} />
        </div>
      </div>

      {/* Highlights band */}
      <section className="border-y border-gray-100 bg-gray-50/60 py-12">
        <div className="container-x grid grid-cols-2 gap-6 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.title} className="text-center">
              <h3 className="font-heading text-base font-bold uppercase text-ink">
                {h.title}
              </h3>
              <p className="mt-2 text-sm text-ink/60">{h.body}</p>
            </div>
          ))}
        </div>
      </section>

      <ProductReviews rating={product.rating} count={product.reviewCount} />

      <RelatedProducts products={related} />
    </>
  );
}
