const partners = [
  "Sedbergh",
  "Core Fitness",
  "Listers Health",
  "180 Fitness",
  "Fraser Suites",
  "R&W",
];

export default function TrustedBy() {
  return (
    <section className="border-y border-gray-100 py-14">
      <div className="container-x">
        <h2 className="text-center font-heading text-2xl font-bold text-ink sm:text-3xl">
          Trusted by 1,000+ Gyms &amp; Businesses
        </h2>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((p) => (
            <span
              key={p}
              className="text-lg font-bold uppercase tracking-wide text-gray-400"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
