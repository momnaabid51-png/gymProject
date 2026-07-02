import InfoPageHeader from "@/components/layout/InfoPageHeader";

export const metadata = { title: "Delivery Information | Sabna Gym" };

const zones = [
  { zone: "Mainland UK", time: "2–4 working days", cost: "Free over $300, otherwise $19.99" },
  { zone: "UK Highlands & Islands", time: "4–6 working days", cost: "$29.99" },
  { zone: "Europe", time: "5–8 working days", cost: "From $39.99" },
];

export default function DeliveryInformationPage() {
  return (
    <div>
      <InfoPageHeader
        title="Delivery Information"
        description="Everything you need to know about how and when your order will arrive."
      />
      <div className="container-x max-w-3xl py-16">
        <section>
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Delivery Times & Costs
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-ink/60">
                <tr>
                  <th className="px-4 py-3">Zone</th>
                  <th className="px-4 py-3">Estimated Time</th>
                  <th className="px-4 py-3">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {zones.map((z) => (
                  <tr key={z.zone}>
                    <td className="px-4 py-3 font-medium text-ink">{z.zone}</td>
                    <td className="px-4 py-3 text-ink/70">{z.time}</td>
                    <td className="px-4 py-3 text-ink/70">{z.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 space-y-4 text-sm text-ink/70">
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Large & Heavy Items
          </h2>
          <p>
            Racks, benches and cardio machines are delivered by our two-person
            kerbside delivery service. You&apos;ll receive a call or text ahead of
            time to arrange a convenient delivery window.
          </p>
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Tracking Your Order
          </h2>
          <p>
            Once your order has shipped you&apos;ll receive a confirmation email
            with tracking details. You can also check your order status any
            time from your account.
          </p>
        </section>
      </div>
    </div>
  );
}
