"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { process } from "@/data/content";
import { SectionLabel, SectionTitle } from "@/components/ui";
import Icon from "@/components/Icon";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProcessSection() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        ".process-progress",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ".process-grid", start: "top 75%", end: "bottom 60%", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative px-6 py-24 sm:px-14 sm:py-32 lg:px-24">
      <div className="mb-14 flex flex-col gap-8 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionLabel index="05" className="mb-6">
            Process
          </SectionLabel>
          <SectionTitle>
            How I <span className="font-dancing normal-case text-accent">work</span>
          </SectionTitle>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/60 sm:text-base" data-reveal>
          A clear, collaborative process that keeps you in the loop — and keeps the product
          moving from insight to launch.
        </p>
      </div>

      <div className="process-grid relative">
        <div className="absolute inset-x-0 top-0 hidden h-px bg-white/10 lg:block">
          <div className="process-progress h-full origin-left bg-accent" />
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:pt-10">
          {process.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-500 hover:border-accent/50 hover:bg-white/[0.05]">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-700 group-hover:bg-accent/20" />
              <div className="flex items-start justify-between">
                <span className="font-belanosima text-7xl font-bold leading-none text-white/10 transition-colors duration-500 group-hover:text-accent">
                  0{i + 1}
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white/60">
                  {step.time}
                </span>
              </div>
              <div>
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg text-accent transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-accent group-hover:text-black">
                  <Icon name={step.icon} />
                </span>
                <h3 className="font-belanosima text-3xl font-bold uppercase text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
