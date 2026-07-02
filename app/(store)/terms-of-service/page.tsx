import InfoPageHeader from "@/components/layout/InfoPageHeader";

export const metadata = { title: "Terms of Service | Sabna Gym" };

const sections = [
  {
    title: "1. Orders & Payment",
    body: "By placing an order you confirm that all details supplied are accurate. Payment is taken at checkout via card, PayPal, Apple Pay, Google Pay or cash on delivery where available. All prices are shown in USD and include VAT unless stated otherwise.",
  },
  {
    title: "2. Pricing & Availability",
    body: "We reserve the right to correct pricing errors and to limit order quantities. Stock levels shown on the site are indicative and may change between order and dispatch.",
  },
  {
    title: "3. Delivery",
    body: "Delivery times quoted at checkout are estimates, not guarantees. See our Delivery Information page for full details on timescales and costs by region.",
  },
  {
    title: "4. Returns & Warranty",
    body: "Our 30-day return policy and minimum 1-year warranty apply to all products purchased through this site. See the Return Policy and Warranty pages for details.",
  },
  {
    title: "5. Use of This Site",
    body: "You agree not to misuse this site, attempt to gain unauthorised access to any part of it, or use it for any unlawful purpose.",
  },
  {
    title: "6. Limitation of Liability",
    body: "Sabna Gym is not liable for indirect or consequential loss arising from use of our products or this website, to the extent permitted by law.",
  },
  {
    title: "7. Changes to These Terms",
    body: "We may update these terms from time to time. Continued use of the site after changes are posted constitutes acceptance of the revised terms.",
  },
];

export default function TermsOfServicePage() {
  return (
    <div>
      <InfoPageHeader title="Terms of Service" />
      <div className="container-x max-w-3xl py-16 space-y-8">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="font-heading text-lg font-bold uppercase text-ink">
              {s.title}
            </h2>
            <p className="mt-2 text-sm text-ink/70">{s.body}</p>
          </section>
        ))}
        <p className="text-xs text-ink/50">Last updated: January 2026</p>
      </div>
    </div>
  );
}
