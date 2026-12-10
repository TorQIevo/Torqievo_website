const items = [
  "Business Web Profiles",
  "E-commerce Stores",
  "Web Applications",
  "Mobile Apps",
  "Custom Software",
  "Fashion & Clothing Stores",
  "Vehicle Accessories Stores",
  "Online Bookings",
  "Payments & Invoicing",
  "Dashboards",
  "Automation",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-lavender/10 bg-white/[0.02] py-5" aria-hidden>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-midnight to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-midnight to-transparent" />
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-lg font-medium text-lavender/50 sm:text-xl">
            {t}
            <span className="size-1.5 rotate-45 bg-bright/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
