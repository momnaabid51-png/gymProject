export default function StarRating({
  rating,
  count,
  className = "",
}: {
  rating: number;
  count?: number;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <svg
            key={i}
            className={`h-4 w-4 ${
              i <= Math.round(rating) ? "text-brand-primary" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.05 2.9c.3-.92 1.6-.92 1.9 0l1.36 4.18a1 1 0 0 0 .95.69h4.4c.96 0 1.36 1.23.58 1.8l-3.56 2.58a1 1 0 0 0-.36 1.12l1.36 4.18c.3.92-.76 1.68-1.54 1.12l-3.56-2.58a1 1 0 0 0-1.18 0l-3.56 2.58c-.78.56-1.84-.2-1.54-1.12l1.36-4.18a1 1 0 0 0-.36-1.12L1.69 9.57c-.78-.57-.38-1.8.58-1.8h4.4a1 1 0 0 0 .95-.69L9.05 2.9Z" />
          </svg>
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-500">({count})</span>
      )}
    </div>
  );
}
