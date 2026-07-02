import InfoPageHeader from "@/components/layout/InfoPageHeader";

export const metadata = { title: "Return Policy | Sabna Gym" };

const steps = [
  {
    title: "Request a return",
    body: "Email office@sabnagym.com or call 01845 626150 with your order number within 30 days of delivery.",
  },
  {
    title: "Pack it up",
    body: "Repackage the item in its original packaging where possible, including all accessories and manuals.",
  },
  {
    title: "We collect or you ship",
    body: "For large items we'll arrange collection; for smaller items we'll send a prepaid returns label.",
  },
  {
    title: "Get refunded",
    body: "Once we receive and inspect the item, your refund is processed to the original payment method within 5 working days.",
  },
];

export default function ReturnsPage() {
  return (
    <div>
      <InfoPageHeader
        title="Return Policy"
        description="Hassle-free 30-day returns on every order. If you're not happy, we'll make it right."
      />
      <div className="container-x max-w-3xl py-16">
        <ol className="space-y-6">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-primary text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm text-ink/70">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-10 space-y-4 text-sm text-ink/70">
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Conditions
          </h2>
          <p>
            Items must be unused, in resaleable condition and returned within
            30 days of delivery. Assembled furniture and used cardio
            equipment may be subject to a restocking fee. Faulty items are
            always covered — see our{" "}
            <a href="/warranty" className="text-brand-primary hover:underline">
              warranty policy
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
