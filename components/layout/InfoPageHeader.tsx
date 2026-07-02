export default function InfoPageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-brand-dark py-14 text-center text-white">
      <div className="container-x">
        <p className="text-xs uppercase tracking-wide text-white/60">
          Home / {title}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold uppercase sm:text-h2">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/70">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
