export default function ValueProps() {
  return (
    <section className="container-x py-16">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <h2 className="font-heading text-3xl font-bold uppercase leading-tight text-ink sm:text-h2">
          Built for Strength
          <br />
          Made for Fitness
        </h2>
        <div>
          <p className="text-lg text-ink/80">
            We design equipment that performs under pressure. Every barbell,
            dumbbell and plate is built to last, tested in real gyms, and trusted
            by lifters who demand the best. No shortcuts, no compromises — just
            kit you can rely on, session after session.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded bg-gray-50 px-3 py-1.5 text-sm">
            <span className="font-semibold">Excellent</span>
            <span className="text-brand-primary">★★★★★</span>
            <span className="text-gray-500">335 reviews on Trustpilot</span>
          </div>
        </div>
      </div>
    </section>
  );
}
