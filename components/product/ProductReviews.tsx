import StarRating from "@/components/ui/StarRating";

const reviews = [
  {
    name: "Roger H.",
    rating: 5,
    body: "Excellent price, amazing quality and speedy delivery. What's not to love.",
  },
  {
    name: "Mark P.",
    rating: 5,
    body: "Thank you for the fantastic service! We're delighted to hear you're happy with the price, quality and delivery speed.",
  },
  {
    name: "Ian C.",
    rating: 5,
    body: "Amazing, really happy with the product. Will order again without hesitation.",
  },
  {
    name: "George W.",
    rating: 4,
    body: "Ordered the 10mm 1x1 mats and they're just what I needed for my home gym. They're firm and hard wearing.",
  },
];

export default function ProductReviews({
  rating,
  count,
}: {
  rating: number;
  count: number;
}) {
  return (
    <section className="bg-gray-50/60 py-16">
      <div className="container-x">
        <h2 className="text-center font-heading text-3xl font-bold uppercase text-ink sm:text-h2">
          Customer Reviews
        </h2>
        <div className="mt-4 flex items-center justify-center gap-3">
          <StarRating rating={rating} />
          <span className="text-sm text-gray-500">
            {rating.toFixed(1)} out of 5 · {count} reviews
          </span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-lg border border-gray-100 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-ink">{r.name}</span>
                <span className="rounded bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                  Verified
                </span>
              </div>
              <div className="mt-2">
                <StarRating rating={r.rating} />
              </div>
              <p className="mt-3 text-sm text-ink/70">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
