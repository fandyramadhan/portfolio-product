"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { marquee } from "@/data/content";
import { Sparkle } from "@/components/ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Row({ reverse, tone }) {
  const items = [...marquee, ...marquee];
  return (
    <div
      className={`marquee-row flex w-max items-center ${reverse ? "marquee-reverse" : ""}`}
      data-tone={tone}>
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
          {items.map((word, i) => (
            <span key={`${copy}-${i}`} className="flex items-center">
              <span className="px-6 font-belanosima text-3xl font-bold uppercase leading-none sm:px-8 sm:text-5xl">
                {word}
              </span>
              <Sparkle className="h-5 w-5 shrink-0 sm:h-7 sm:w-7" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function MarqueeBand() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rows = gsap.utils.toArray(".marquee-row", root.current);
      const tweens = rows.map((row) => {
        const rev = row.classList.contains("marquee-reverse");
        return gsap.fromTo(
          row,
          { xPercent: rev ? -50 : 0 },
          { xPercent: rev ? 0 : -50, duration: 38, ease: "none", repeat: -1 },
        );
      });
      // Speed up with scroll velocity and flip with scroll direction.
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 4);
          tweens.forEach((t) => {
            gsap.to(t, { timeScale: boost * self.direction, duration: 0.2, overwrite: true });
            gsap.to(t, { timeScale: self.direction, duration: 1.2, delay: 0.2 });
          });
        },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Skills" className="relative z-10 overflow-hidden py-16 sm:py-24">
      <div className="relative">
        <div className="-mx-10 -rotate-[4deg] overflow-hidden border-y border-white/10 bg-[#0d0d0f] py-4 text-white/80 sm:py-5">
          <Row reverse tone="dark" />
        </div>
        <div className="absolute inset-x-0 top-1/2 -mx-10 -translate-y-1/2 rotate-[3deg] overflow-hidden bg-accent py-4 text-black shadow-[0_20px_60px_-20px_rgba(255,167,5,0.5)] sm:py-5">
          <Row tone="accent" />
        </div>
      </div>
    </section>
  );
}
