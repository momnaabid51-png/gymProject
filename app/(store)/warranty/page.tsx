import InfoPageHeader from "@/components/layout/InfoPageHeader";

export const metadata = { title: "Warranty | Sabna Gym" };

const coverage = [
  { part: "Steel frames & racks", period: "1 year minimum" },
  { part: "Upholstery & padding", period: "6 months" },
  { part: "Cardio machine motors", period: "1 year" },
  { part: "Cables, pulleys & moving parts", period: "6 months" },
];

export default function WarrantyPage() {
  return (
    <div>
      <InfoPageHeader
        title="Warranty"
        description="Every product we sell is backed by a minimum 1-year warranty against manufacturing defects."
      />
      <div className="container-x max-w-3xl py-16">
        <section>
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            What&apos;s Covered
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-gray-100">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-ink/60">
                <tr>
                  <th className="px-4 py-3">Part</th>
                  <th className="px-4 py-3">Warranty Period</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {coverage.map((c) => (
                  <tr key={c.part}>
                    <td className="px-4 py-3 font-medium text-ink">{c.part}</td>
                    <td className="px-4 py-3 text-ink/70">{c.period}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 space-y-4 text-sm text-ink/70">
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Making a Claim
          </h2>
          <p>
            If a product develops a fault covered by warranty, contact our
            support team with your order number and a description (and
            photos, where possible) of the issue. We&apos;ll arrange a repair,
            replacement part or replacement unit at no cost to you.
          </p>
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            What&apos;s Not Covered
          </h2>
          <p>
            Normal wear and tear, damage from misuse or improper assembly,
            and cosmetic scuffs from commercial use are not covered under
            warranty.
          </p>
        </section>
      </div>
    </div>
  );
}
