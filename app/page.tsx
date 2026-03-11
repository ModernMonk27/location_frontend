import Link from "next/link";

const cards = [
  {
    title: "Address Lookup",
    description: "Search, reverse geocode, and validate delivery addresses.",
    href: "/address-lookup",
    accent: "from-emerald-200/60 to-white",
  },
  {
    title: "Live Tracking",
    description: "Watch delivery agents move in real time with Socket.IO.",
    href: "/live-tracking",
    accent: "from-amber-200/60 to-white",
  },
];

export default function HomePage() {
  console.log("Rendering HomePage");
  return (
    <section className="space-y-10">
      <div className="max-w-2xl space-y-3">
        <span className="badge">PWA Dashboard</span>
        <h2 className="text-3xl font-semibold text-ink md:text-4xl">
          Delivery intelligence for every dispatch.
        </h2>
        <p className="text-base text-ink/70">
          Choose a workflow below to look up precise addresses or follow
          delivery agents on a live map.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className={`card group border border-transparent bg-gradient-to-br ${card.accent} transition hover:border-ink/10`}
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <h3 className="text-xl font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{card.description}</p>
              </div>
              <span className="text-sm font-semibold text-ink/70 transition group-hover:text-ink">
                Open workspace ?
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
