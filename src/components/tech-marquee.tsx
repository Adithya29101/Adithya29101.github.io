export default function TechMarquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];

  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-[var(--border)] bg-[var(--panel)] py-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent"
      />
      <div className="marquee-track items-center gap-3">
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--panel-solid)] px-4 py-2 font-mono text-xs font-medium tracking-wide text-[var(--text-muted)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
            {item}
          </span>
        ))}
      </div>
      <span className="sr-only">Technologies: {items.join(", ")}</span>
    </div>
  );
}
