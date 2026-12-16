"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { archive } from "@/data/content";
import { SectionLabel, ArrowUpRight } from "@/components/ui";

gsap.registerPlugin(useGSAP);

export default function ArchiveSection() {
  const root = useRef(null);
  const preview = useRef(null);
  const mover = useRef({});
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      gsap.set(preview.current, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });
      mover.current = {
        x: gsap.quickTo(preview.current, "x", { duration: 0.6, ease: "power3" }),
        y: gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3" }),
      };
    },
    { scope: root },
  );

  const onMove = (e) => {
    const box = root.current.getBoundingClientRect();
    mover.current.x?.(e.clientX - box.left);
    mover.current.y?.(e.clientY - box.top);
  };

  const show = (i) => {
    setActive(i);
    gsap.to(preview.current, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power3.out" });
  };
  const hide = () => {
    setActive(-1);
    gsap.to(preview.current, { autoAlpha: 0, scale: 0.6, duration: 0.35, ease: "power3.in" });
  };

  return (
    <section
      id="archive"
      ref={root}
      onMouseMove={onMove}
      className="relative px-6 py-24 sm:px-14 sm:py-32 lg:px-24">
      <div className="mb-12 flex items-end justify-between gap-6">
        <div>
          <SectionLabel index="03" className="mb-6">
            Archive
          </SectionLabel>
          <h2 className="font-belanosima text-5xl font-bold uppercase leading-none text-white sm:text-6xl lg:text-7xl">
            All projects
          </h2>
        </div>
        <p className="hidden font-mono text-xs uppercase tracking-[0.2em] text-white/60 sm:block">
          {String(archive.length).padStart(2, "0")} projects · 2023 — 2025
        </p>
      </div>

      {/* Header row */}
      <div className="hidden grid-cols-12 gap-6 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 md:grid">
        <span className="col-span-5">Project</span>
        <span className="col-span-3">Type</span>
        <span className="col-span-3">Role</span>
        <span className="col-span-1 text-right">Year</span>
      </div>

      <ul onMouseLeave={hide}>
        {archive.map((item, i) => (
          <li key={item.name} data-reveal>
            <a
              href="#work"
              onMouseEnter={() => show(i)}
              className={`group grid grid-cols-[64px_1fr_auto] items-center gap-4 border-b border-white/10 py-5 transition-colors duration-300 md:grid-cols-12 md:gap-6 md:py-8 ${
                active !== -1 && active !== i ? "text-white/30" : "text-white"
              }`}>
              {/* mobile thumbnail */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt=""
                loading="lazy"
                className="h-12 w-16 rounded-lg object-cover md:hidden"
              />
              <span className="flex items-center gap-4 md:col-span-5">
                <span className="font-belanosima text-3xl font-bold uppercase leading-none transition-transform duration-500 group-hover:translate-x-3 sm:text-4xl lg:text-5xl">
                  {item.name}
                </span>
                <ArrowUpRight className="hidden h-6 w-6 -translate-x-3 text-accent opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block" />
              </span>
              <span className="hidden text-sm text-current opacity-70 md:col-span-3 md:block">
                {item.type}
              </span>
              <span className="hidden text-sm text-current opacity-70 md:col-span-3 md:block">
                {item.role}
              </span>
              <span className="text-right font-mono text-xs text-current opacity-70 md:col-span-1 md:text-sm">
                {item.year}
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview (pointer devices only) */}
      <div
        ref={preview}
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[240px] w-[320px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60 [@media(hover:hover)]:md:block">
        {archive.map((item, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={item.name}
            src={item.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              active === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
