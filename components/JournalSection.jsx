import { notes } from "@/data/content";
import { SectionLabel, SectionTitle, PillLink, ArrowUpRight } from "@/components/ui";

export default function JournalSection() {
  return (
    <section className="relative px-6 py-24 sm:px-14 sm:py-32 lg:px-24">
      <div className="mb-14 flex flex-col gap-8 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionLabel index="08" className="mb-6">
            Journal
          </SectionLabel>
          <SectionTitle>
            Latest <span className="text-accent">notes</span>
          </SectionTitle>
        </div>
        <div data-reveal>
          <PillLink href="#" variant="ghost">
            Read the journal
          </PillLink>
        </div>
      </div>

      <ul className="grid gap-10 md:grid-cols-3 md:gap-6">
        {notes.map((n) => (
          <li key={n.title} data-reveal>
            <a href="#" className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0e]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={n.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white/80 backdrop-blur-md">
                  {n.tag}
                </span>
                <span className="absolute bottom-4 right-4 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-accent text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                {n.date} · {n.read}
              </p>
              <h3 className="mt-2 text-xl font-semibold leading-snug text-white transition-colors group-hover:text-accent sm:text-2xl">
                {n.title}
              </h3>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
