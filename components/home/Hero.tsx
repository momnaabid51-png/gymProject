import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-brand-dark text-white">
      <div className="container-x grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded bg-white/10 px-3 py-1 text-xs font-semibold">
            ★★★★★ Rated Excellent on Trustpilot
          </span>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-white/70">
            Available in pairs from 1kg to 50kg
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-h1">
            Commercial Grade
            <br />
            Gym Equipment
            <br />
            <span className="text-brand-primary">From Only $17.99</span>
          </h1>
          <p className="mt-5 max-w-md text-white/80">
            Dumbbells, racks, benches and cardio built to perform under pressure
            — trusted by lifters who demand the best.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">
              Shop Now
            </Link>
            <Link href="/shop?category=dumbbells" className="btn-outline">
              Try Our Best Sellers
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
          <Image
            src="/products/rubber-hex-dumbbell.webp"
            alt="Commercial grade rubber hex dumbbells"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-6"
          />
        </div>
      </div>
    </section>
  );
}
