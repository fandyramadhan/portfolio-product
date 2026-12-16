"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { about, site } from "@/data/content";
import { SectionLabel, PillLink, FloatShape } from "@/components/ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// back → front. Positions fan out further on hover (group-hover).
const fan = [
  {
    src: "/assets/gen/workspace.webp",
    alt: "Workspace",
    cls: "-translate-x-[92%] -translate-y-[47%] -rotate-[13deg] group-hover:-translate-x-[108%] group-hover:-rotate-[17deg]",
  },
  {
    src: "/assets/projects/finflow.webp",
    alt: "Finflow project",
    cls: "-translate-x-[8%] -translate-y-[47%] rotate-[13deg] group-hover:translate-x-[8%] group-hover:rotate-[17deg]",
  },
  {
    src: "/assets/projects/orbit.webp",
    alt: "Orbit project",
    cls: "-translate-x-[30%] -translate-y-[53%] rotate-[5deg] group-hover:-translate-x-[24%] group-hover:rotate-[8deg]",
  },
  {
    src: "/assets/img-about.webp",
    alt: "Portrait",
    badge: true,
    cls: "-translate-x-[62%] -translate-y-1/2 -rotate-[3deg] group-hover:-translate-y-[55%] group-hover:-rotate-[1deg]",
  },
];

const clean = (w) => w.toLowerCase().replace(/[^a-z-]/g, "");

export default function AboutSection() {
  const root = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Word-by-word light-up, scrubbed to scroll.
      if (!reduce) {
        // Dim the words only once the statement scrolls into view, so the
        // text keeps full contrast until it is actually about to be read.
        ScrollTrigger.create({
          trigger: ".about-statement",
          start: "top bottom",
          once: true,
          onEnter: () => gsap.set(".about-word", { opacity: 0.12 }),
        });
        gsap.fromTo(
          ".about-word",
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            immediateRender: false,
            scrollTrigger: {
              trigger: ".about-statement",
              start: "top 85%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );
      }

      // Count-up stats.
      gsap.utils.toArray(".about-stat").forEach((el) => {
        const target = Number(el.dataset.value);
        const obj = { v: reduce ? target : 0 };
        el.textContent = String(obj.v);
        if (reduce) return;
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="about"
      ref={root}
      className="relative overflow-x-clip px-6 py-24 sm:px-14 sm:py-32 lg:px-24 lg:py-40">
      <div className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[120px]" />

      <FloatShape
        src="/assets/gen/shape-torus.webp"
        speed={0.5}
        className="-right-10 top-[38%] z-20 hidden h-40 w-40 sm:block lg:right-[4%] lg:top-[30%] lg:h-48 lg:w-48"
      />
      <FloatShape
        src="/assets/gen/shape-sphere.webp"
        speed={0.25}
        delay="-3s"
        className="-left-12 bottom-24 h-28 w-28 opacity-80 lg:left-[44%] lg:h-32 lg:w-32"
      />

      <SectionLabel index="01" className="mb-10 sm:mb-14">
        {about.label}
      </SectionLabel>

      <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <p className="about-statement relative font-belanosima text-[13vw] font-bold uppercase leading-[0.95] tracking-tight [text-wrap:balance] sm:text-[9vw] lg:col-span-7 lg:text-[5.6vw]">
          {about.statement.split(" ").map((word, i) => (
            <span
              key={i}
              className={`about-word inline-block pr-[0.25em] ${
                about.highlight.includes(clean(word)) ? "text-accent" : "text-white"
              }`}>
              {word}
            </span>
          ))}
        </p>

        {/* Fanned photo stack (NOVAK-style) */}
        <div data-reveal className="about-fan group relative mx-auto h-[360px] w-full max-w-[460px] sm:h-[420px] lg:col-span-5 lg:h-[440px]">
          {fan.map((card, i) => (
            <figure
              key={card.src}
              className={`about-card absolute left-1/2 top-1/2 aspect-[4/5] w-[52%] sm:w-[58%] overflow-hidden rounded-3xl border border-white/15 bg-[#0c0c0e] shadow-2xl shadow-black/70 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${card.cls}`}
              style={{ zIndex: i + 1 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={card.src} alt={card.alt} loading="lazy" className="h-full w-full object-cover" />
              {card.badge && (
                <figcaption className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-2 text-xs text-white/85 backdrop-blur-md">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {site.available}
                </figcaption>
              )}
            </figure>
          ))}
          <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-black">
            ✦ Behind the work
          </span>
        </div>
      </div>

      <div className="mt-20 grid gap-14 sm:mt-28 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-5 text-base leading-relaxed text-white/60 sm:text-lg lg:col-span-5">
          {about.body.map((p, i) => (
            <p key={i} data-reveal>
              {p}
            </p>
          ))}
          <div className="pt-4" data-reveal>
            <PillLink href="#contact">Work with me</PillLink>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 lg:col-span-6 lg:col-start-7 lg:border-t-0 lg:pt-0">
          {about.stats.map((s) => (
            <div key={s.label} data-reveal className="flex flex-col border-l border-white/10 pl-5">
              {/* dt must precede dd in the markup; `order-last` keeps the label visually below. */}
              <dt className="order-last mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                {s.label}
              </dt>
              <dd className="font-belanosima text-6xl font-bold leading-none text-white sm:text-7xl">
                <span className="about-stat" data-value={s.value}>
                  {s.value}
                </span>
                <span className="text-accent">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
