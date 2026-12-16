// Sample client logos — simple placeholder marks. Replace with real SVG logos.
const marks = {
  orbit: (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.4">
      <circle cx="16" cy="16" r="6" fill="currentColor" stroke="none" />
      <ellipse cx="16" cy="16" rx="14" ry="6" transform="rotate(-30 16 16)" />
    </svg>
  ),
  stack: (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor">
      <path d="M16 3 30 10 16 17 2 10Z" />
      <path d="m4.6 14.6 11.4 5.7 11.4-5.7L30 16 16 23 2 16Z" opacity=".7" />
      <path d="m4.6 20.6 11.4 5.7 11.4-5.7L30 22 16 29 2 22Z" opacity=".45" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor">
      <path d="M16 1c.8 8.4 6.6 14.2 15 15-8.4.8-14.2 6.6-15 15-.8-8.4-6.6-14.2-15-15C9.4 15.2 15.2 9.4 16 1Z" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor">
      <rect x="2" y="2" width="12" height="12" rx="3" />
      <rect x="18" y="2" width="12" height="12" rx="6" />
      <rect x="2" y="18" width="12" height="12" rx="6" />
      <rect x="18" y="18" width="12" height="12" rx="3" opacity=".5" />
    </svg>
  ),
  wave: (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M2 12c4-6 8-6 12 0s8 6 12 0" />
      <path d="M6 22c4-6 8-6 12 0s8 6 12 0" opacity=".6" />
    </svg>
  ),
  hex: (
    <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.6">
      <path d="M16 2 28 9v14l-12 7-12-7V9Z" />
      <path d="M16 10 22 13.5v7L16 24l-6-3.5v-7Z" fill="currentColor" stroke="none" />
    </svg>
  ),
};

const clients = [
  { name: "Lumora", mark: "orbit" },
  { name: "Stackwise", mark: "stack" },
  { name: "Novaspark", mark: "spark" },
  { name: "Gridline", mark: "grid" },
  { name: "Tidepay", mark: "wave" },
  { name: "Hexa Health", mark: "hex" },
];

export default function ClientLogos() {
  const row = [...clients, ...clients];
  return (
    <section aria-label="Clients" className="relative px-6 pb-8 sm:px-14 lg:px-24">
      <div className="flex flex-col gap-8 border-y border-white/10 py-10 lg:flex-row lg:items-center lg:gap-14">
        <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-white/60 lg:w-48">
          Trusted by product teams at
        </p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="flex w-max animate-[logos_32s_linear_infinite] items-center gap-14 hover:[animation-play-state:paused]">
            {row.map((c, i) => (
              <li
                key={i}
                aria-hidden={i >= clients.length}
                className="flex items-center gap-3 text-white/60 transition-colors duration-300 hover:text-accent">
                {marks[c.mark]}
                <span className="whitespace-nowrap text-xl font-semibold tracking-tight">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
