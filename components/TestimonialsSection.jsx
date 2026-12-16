import { testimonials } from "@/data/content";
import { SectionLabel, SectionTitle } from "@/components/ui";

const initials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

export default function TestimonialsSection() {
  return (
    <section className="relative px-6 py-24 sm:px-14 sm:py-32 lg:px-24">
      <div className="mb-14 sm:mb-20">
        <SectionLabel index="07" className="mb-6">
          Kind words
        </SectionLabel>
        <SectionTitle>
          What clients <span className="text-accent">say</span>
        </SectionTitle>
      </div>

      <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
        {testimonials.map((t, i) => (
          <li
            key={t.name}
            data-reveal
            className={`flex flex-col justify-between gap-10 rounded-3xl border p-7 sm:p-8 ${
              i === 1
                ? "relative border-accent bg-accent text-black md:-top-6"
                : "border-white/10 bg-white/[0.03] text-white"
            }`}>
            <div>
              <span
                className={`block font-belanosima text-7xl font-bold leading-[0.6] ${
                  i === 1 ? "text-black/80" : "text-accent"
                }`}
                aria-hidden="true">
                &ldquo;
              </span>
              <blockquote
                className={`mt-6 text-lg leading-relaxed ${i === 1 ? "text-black" : "text-white/85"}`}>
                {t.quote}
              </blockquote>
            </div>
            <div
              className={`flex items-center gap-4 border-t pt-6 ${
                i === 1 ? "border-black/15" : "border-white/10"
              }`}>
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full font-semibold ${
                  i === 1 ? "bg-black text-accent" : "bg-white/10 text-white"
                }`}>
                {initials(t.name)}
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className={`block text-xs ${i === 1 ? "text-black/60" : "text-white/50"}`}>
                  {t.role}
                </span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
