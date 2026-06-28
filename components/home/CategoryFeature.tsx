import Image from "next/image";
import Link from "next/link";

export default function CategoryFeature() {
  return (
    <section className="container-x py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-50">
          <Image
            src="/products/3-tier-dumbbell-rack.webp"
            alt="Dumbbell racks and storage"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-8"
          />
        </div>
        <div>
          <h2 className="font-heading text-3xl font-bold uppercase text-ink sm:text-h2">
            Shop Racks &amp; Storage
          </h2>
          <p className="mt-4 max-w-md text-ink/70">
            Keep your training floor tidy and your weights within reach. Our
            heavy-duty racks are built from welded steel and finished to survive
            the busiest commercial gyms — and look great in a home setup too.
          </p>
          <Link href="/shop?category=racks-storage" className="btn-primary mt-7">
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
