const reviews = [
  {
    name: "Richard H.",
    title: "Good product",
    body: "Good product, delivered as promised. Quality is excellent and arrived quicker than expected.",
    date: "1 day ago",
  },
  {
    name: "Brian S.",
    title: "Great product",
    body: "Great product, easy ordering with a very fast delivery. Would recommend this company.",
    date: "2 days ago",
  },
  {
    name: "Mandy J.",
    title: "Brilliant service start to finish",
    body: "Brilliant service from start to finish — the delivery was easy and the gym mats are great quality.",
    date: "2 days ago",
  },
  {
    name: "Pete C.",
    title: "Great service — super fast!",
    body: "Great service, super fast delivery and the kit is exactly as described. Very happy.",
    date: "3 days ago",
  },
];

export default function Reviews() {
  return (
    <section className="bg-gray-50/60 py-16">
      <div className="container-x">
        <h2 className="text-center font-heading text-3xl font-bold uppercase text-ink sm:text-h2">
          Our Trustpilot Reviews
        </h2>
        <div className="mt-4 flex items-center justify-center gap-2 text-sm">
          <span className="font-semibold">Excellent</span>
          <span className="text-brand-primary">★★★★★</span>
          <span className="text-gray-500">Rated 4.8 / 5 based on 335 reviews</span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="flex flex-col rounded-lg border border-gray-100 bg-white p-5"
            >
              <span className="text-brand-primary">★★★★★</span>
              <h3 className="mt-3 text-sm font-bold text-ink">{r.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink/70">{r.body}</p>
              <div className="mt-4 text-xs text-gray-400">
                {r.name} · {r.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
