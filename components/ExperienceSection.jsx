import { experience, stack, recognition } from "@/data/content";
import { SectionLabel, SectionTitle, ArrowUpRight } from "@/components/ui";
import Icon from "@/components/Icon";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/10 px-6 py-24 sm:px-14 sm:py-32 lg:px-24">
      <div className="mb-14 sm:mb-20">
        <SectionLabel index="06" className="mb-6">
          Experience
        </SectionLabel>
        <SectionTitle>
          Where I&apos;ve <span className="text-accent">been</span>
        </SectionTitle>
      </div>

      <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Timeline */}
        <ol className="lg:col-span-7">
          {experience.map((job) => (
            <li
              key={job.role + job.period}
              data-reveal
              className="group grid gap-3 border-b border-white/10 py-8 first:pt-0 sm:grid-cols-[1fr_auto] sm:gap-8">
              <div>
                <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-accent sm:text-2xl">
                  {job.role}
                </h3>
                <p className="mt-1 text-sm text-white/60">{job.company}</p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">
                  {job.text}
                </p>
              </div>
              <span className="h-fit w-fit rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-white/60 sm:order-none">
                {job.period}
              </span>
            </li>
          ))}
        </ol>

        {/* Stack + recognition */}
        <div className="flex flex-col gap-14 lg:col-span-4 lg:col-start-9">
          <div data-reveal>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              Toolkit
            </h3>
            <ul className="grid grid-cols-2 gap-3">
              {stack.map((t) => (
                <li
                  key={t.name}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-accent/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-white/80 transition-colors group-hover:bg-accent group-hover:text-black">
                    <Icon name={t.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-white">{t.name}</span>
                    <span className="block truncate text-xs text-white/60">{t.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              Recognition
            </h3>
            <ul>
              {recognition.map((r) => (
                <li
                  key={r.title + r.by}
                  className="group flex items-center justify-between gap-4 border-b border-white/10 py-4 text-sm">
                  <span className="text-white">
                    {r.title}
                    <span className="text-white/60"> · {r.by}</span>
                  </span>
                  <span className="flex items-center gap-2 font-mono text-xs text-white/60">
                    {r.year}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-colors group-hover:text-accent" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
