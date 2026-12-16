/** `(01) ABOUT` style eyebrow label. */
export function SectionLabel({ index, children, className = "" }) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-white/50 ${className}`}>
      <span className="text-accent">({index})</span>
      <span>{children}</span>
      <span className="h-px w-10 bg-white/20" />
    </p>
  );
}

/** Big condensed display heading used by every section. */
export function SectionTitle({ children, className = "" }) {
  return (
    <h2
      className={`font-belanosima text-[13vw] font-bold uppercase leading-[0.9] tracking-tight text-white [text-wrap:balance] sm:text-[9vw] lg:text-[6.5vw] ${className}`}>
      {children}
    </h2>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

/** Four-point sparkle used as a separator in marquees. */
export function Sparkle({ className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

/** Pill button / link. variant: "solid" (accent) | "ghost" (outline). */
export function PillLink({ href, children, variant = "solid", className = "", ...rest }) {
  const base =
    "group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold transition-all duration-300";
  const styles =
    variant === "solid"
      ? "bg-accent text-black hover:bg-white"
      : "border border-white/20 text-white hover:border-accent hover:text-accent";
  return (
    <a href={href} className={`${base} ${styles} ${className}`} {...rest}>
      {children}
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
          variant === "solid" ? "bg-black text-accent" : "bg-white/10"
        }`}>
        <ArrowUpRight />
      </span>
    </a>
  );
}

/**
 * Decorative 3D object: idles with a gentle float and drifts with scroll
 * (data-speed is picked up by SmoothScroll). Purely decorative.
 */
export function FloatShape({ src, speed = 0.3, className = "", delay = "0s" }) {
  return (
    <div
      data-speed={speed}
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        loading="lazy"
        className="animate-float h-full w-full object-contain drop-shadow-[0_30px_60px_rgba(255,167,5,0.18)]"
        style={{ animationDelay: delay }}
      />
    </div>
  );
}
