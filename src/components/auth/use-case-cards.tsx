const cards = [
  {
    title: "Entity intelligence",
    text: "Map brands, products, campaigns, and policy entities into one review surface.",
  },
  {
    title: "Agent oversight",
    text: "Give AI workflows a single authority layer before they publish or respond.",
  },
  {
    title: "Report workflows",
    text: "Route draft findings into a consistent dashboard shell ready for review states.",
  },
  {
    title: "System settings",
    text: "Prepare a governed control plane for identity, policy, and future tenant setup.",
  },
];

export function UseCaseCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map((card, index) => (
        <article
          className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
          key={card.title}
        >
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/70">
            0{index + 1}
          </div>
          <h2 className="mt-3 text-lg font-semibold text-white">{card.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">{card.text}</p>
        </article>
      ))}
    </div>
  );
}
