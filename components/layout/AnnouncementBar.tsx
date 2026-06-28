const messages = [
  "HASSLE-FREE 30 DAY RETURNS",
  "FREE DELIVERY OVER $300",
  "1 YEAR MINIMUM WARRANTY",
  "SPREAD THE COST AT CHECKOUT",
  "FRIENDLY SUPPORT",
];

export default function AnnouncementBar() {
  return (
    <div className="bg-brand-dark text-white">
      <div className="container-x flex items-center justify-between gap-6 overflow-hidden py-1.5 text-[11px] font-semibold tracking-wide">
        {messages.map((m) => (
          <span key={m} className="hidden whitespace-nowrap sm:inline">
            {m}
          </span>
        ))}
        <span className="whitespace-nowrap sm:hidden">{messages[0]}</span>
      </div>
    </div>
  );
}
