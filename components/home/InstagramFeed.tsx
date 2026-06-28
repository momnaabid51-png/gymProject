import Image from "next/image";

const tiles = [
  "/products/vertical-dumbbell-rack.webp",
  "/products/rubber-hex-dumbbell.webp",
  "/products/cardio-equipment-row.jpg",
  "/products/adjustable-weight-bench.jpg",
];

export default function InstagramFeed() {
  return (
    <section className="py-16">
      <div className="container-x text-center">
        <h2 className="font-heading text-3xl font-bold uppercase text-ink sm:text-h2">
          Follow Us on Instagram
        </h2>
        <p className="mt-3 text-ink/60">
          Follow us @sabnagym for our latest news, customer home gym setups and
          new launches.
        </p>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-7"
        >
          Follow Sabna Gym
        </a>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-1 sm:grid-cols-4">
        {tiles.map((src, i) => (
          <div key={i} className="relative aspect-square bg-gray-100">
            <Image
              src={src}
              alt="Sabna Gym Instagram"
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
