"use client";

import { useState } from "react";
import { services } from "@/data/content";
import { SectionTitle, ArrowUpRight, FloatShape } from "@/components/ui";

export default function ServicesSection() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-accent px-6 py-24 text-black sm:px-14 sm:py-32 lg:px-24">
      {/* big decorative rings + 3D object on the accent background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border-[60px] border-black/[0.06]" />
      <div className="pointer-events-none absolute -bottom-52 -left-40 h-[460px] w-[460px] rounded-full border border-black/10" />
      <FloatShape
        src="/assets/gen/shape-twist.webp"
        speed={0.4}
        className="right-[3%] top-4 hidden h-48 w-48 lg:block xl:h-56 xl:w-56"
      />

      <div className="relative mb-14 grid gap-8 sm:mb-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-black/60">
            <span>(04)</span>
            <span>Services</span>
            <span className="h-px w-10 bg-black/30" />
          </p>
          <SectionTitle className="!text-black">What I can do for you</SectionTitle>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-black/70 sm:text-base lg:col-span-4 lg:justify-self-end" data-reveal>
          One partner from the first workshop to the final line of code — so nothing gets lost
          between strategy, design and build.
        </p>
      </div>

      <ul className="relative border-t border-black/20">
        {services.map((s, i) => {
          const isOpen = open === i;
          return (
            <li key={s.title} className="border-b border-black/20" data-reveal>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center gap-4 py-6 text-left sm:gap-8 sm:py-8">
                <span className="w-8 shrink-0 font-mono text-xs text-black/50 sm:w-12 sm:text-sm">
                  0{i + 1}
                </span>
                <span
                  className={`flex-1 font-belanosima text-[9vw] font-bold uppercase leading-none transition-all duration-500 sm:text-6xl lg:text-7xl ${
                    isOpen ? "text-black" : "text-black/40 group-hover:translate-x-3 group-hover:text-black"
                  }`}>
                  {s.title}
                </span>
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 sm:h-16 sm:w-16 ${
                    isOpen
                      ? "rotate-90 border-black bg-black text-accent"
                      : "border-black/30 group-hover:border-black"
                  }`}>
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}>
                <div className="overflow-hidden">
                  <div className="grid gap-6 pb-8 pl-12 sm:pb-10 sm:pl-20 lg:grid-cols-12">
                    <p className="max-w-xl text-base leading-relaxed text-black/75 sm:text-lg lg:col-span-6">
                      {s.text}
                    </p>
                    <ul className="flex flex-wrap content-start gap-2 lg:col-span-5 lg:col-start-8">
                      {s.items.map((it) => (
                        <li
                          key={it}
                          className="rounded-full border border-black/25 px-4 py-2 text-sm font-medium">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
