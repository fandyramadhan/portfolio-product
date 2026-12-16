"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/content";
import { SectionLabel, SectionTitle, PillLink, ArrowUpRight } from "@/components/ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STICKY_TOP = 110; // px from the top of the viewport (below the header)
const STEP = 28; // px each stacked card peeks below the previous one

function ProjectCard({ p, i, total }) {
  return (
    <article
      className="work-card lg:sticky lg:top-[var(--top)]"
      style={{ "--top": `${STICKY_TOP + i * STEP}px` }}>
      <div className="work-card-inner relative origin-top overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c0e] p-3 sm:p-4">
        <div className="work-card-shade pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Cover */}
          <a
            href={`#${p.slug}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-black lg:col-span-7"
            aria-label={`${p.name} case study`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image}
              alt={`${p.name} — ${p.category}`}
              loading="lazy"
              className="work-img h-full w-full scale-110 object-cover transition-[filter] duration-700 group-hover:brightness-110"
            />
            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white/80 backdrop-blur-md">
              {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="absolute bottom-4 right-4 flex h-14 w-14 scale-75 items-center justify-center rounded-full bg-accent text-black opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </a>

          {/* Details */}
          <div className="flex flex-col justify-between gap-8 px-2 pb-3 sm:px-3 lg:col-span-5 lg:py-4 lg:pr-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-black">
                  {p.year}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
                  {p.category}
                </span>
              </div>
              <h3 className="mt-5 font-belanosima text-5xl font-bold uppercase leading-[0.9] text-white sm:text-6xl xl:text-7xl">
                {p.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-accent">{p.role}</p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
                {p.summary}
              </p>
            </div>

            <div>
              <dl className="grid grid-cols-2 gap-4 border-y border-white/10 py-5">
                {p.metrics.map((m) => (
                  <div key={m.label}>
                    <dd className="font-belanosima text-3xl font-bold text-white sm:text-4xl">
                      {m.value}
                    </dd>
                    <dt className="mt-1 text-xs text-white/50">{m.label}</dt>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  href={`#${p.slug}`}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent">
                  View case study
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function WorkSection() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gsap.utils.toArray(".work-card", root.current);

      // Subtle parallax on every cover.
      cards.forEach((card) => {
        gsap.fromTo(
          card.querySelector(".work-img"),
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // Desktop: stacked sticky cards — the one underneath shrinks and dims.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.querySelector(".work-card-inner"), {
            scale: 0.92 + i * 0.015,
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top bottom",
              end: `top ${STICKY_TOP + (i + 1) * STEP}px`,
              scrub: true,
            },
          });
          gsap.to(card.querySelector(".work-card-shade"), {
            opacity: 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top 60%",
              end: `top ${STICKY_TOP + (i + 1) * STEP}px`,
              scrub: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} className="relative px-6 py-24 sm:px-14 sm:py-32 lg:px-24">
      <div className="mb-14 flex flex-col gap-8 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionLabel index="02" className="mb-6">
            Selected Work
          </SectionLabel>
          <SectionTitle>
            Case <span className="text-accent">Studies</span>
          </SectionTitle>
        </div>
        <div className="max-w-sm" data-reveal>
          <p className="text-sm leading-relaxed text-white/60 sm:text-base">
            A few products I&apos;ve designed and built recently — from early research to
            measurable results after launch.
          </p>
          <PillLink href="#archive" variant="ghost" className="mt-6">
            All projects
          </PillLink>
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:gap-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} i={i} total={projects.length} />
        ))}
      </div>
    </section>
  );
}
