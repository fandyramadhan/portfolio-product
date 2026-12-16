"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { contact, nav, site, socials } from "@/data/content";
import { PillLink, ArrowUpRight, FloatShape } from "@/components/ui";
import { scrollToTarget } from "@/components/SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: site.timezone,
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time || "--:--"}</span>;
}

export default function ContactSection() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".contact-line", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".contact-title", start: "top 85%", once: true },
      });
      gsap.from(".footer-letter", {
        yPercent: 100,
        ease: "power3.out",
        stagger: 0.05,
        scrollTrigger: { trigger: ".footer-wordmark", start: "top bottom", end: "bottom bottom", scrub: 1 },
      });
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer id="contact" ref={root} className="relative overflow-hidden bg-[#070708] pt-24 sm:pt-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[140px]" />

      <FloatShape
        src="/assets/gen/shape-sphere.webp"
        speed={0.45}
        className="right-[10%] top-36 z-10 hidden h-72 w-72 lg:block"
      />
      <FloatShape
        src="/assets/gen/shape-torus.webp"
        speed={0.2}
        delay="-2s"
        className="right-[30%] top-[22rem] hidden h-24 w-24 opacity-70 lg:block"
      />

      <div className="relative px-6 sm:px-14 lg:px-24">
        <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-white/60">
          <span className="text-accent">(09)</span>
          <span>Contact</span>
          <span className="h-px w-10 bg-white/20" />
        </p>

        <div className="relative">
          <span className="mb-1 block origin-left rotate-[354deg] font-dancing text-4xl font-semibold text-accent sm:mb-0 sm:text-6xl lg:text-7xl">
            {contact.script}
          </span>
          <h2 className="contact-title font-belanosima text-[14vw] font-bold uppercase leading-[0.88] tracking-tight text-white lg:text-[10vw]">
            {contact.title.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.04em]">
                <span className="contact-line block">{line}</span>
              </span>
            ))}
          </h2>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">Drop me a line</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${site.email}`}
                className="group relative break-all text-2xl font-semibold text-white sm:text-4xl lg:text-5xl">
                {site.email}
                <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-accent transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </a>
              <button
                type="button"
                onClick={copy}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-accent hover:text-accent">
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              {contact.text}
            </p>
            <PillLink href={`mailto:${site.email}`} className="mt-8">
              Start a project
            </PillLink>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4 lg:col-start-9" data-reveal>
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-white/60">Menu</p>
              <ul className="space-y-2 text-sm">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-white/80 transition-colors hover:text-accent">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-white/60">Socials</p>
              <ul className="space-y-2 text-sm">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 text-white/80 transition-colors hover:text-accent">
                      {s.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2">
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-white/60">Local time</p>
              <p className="text-sm text-white/80">
                <LocalTime /> · {site.location}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.brand}. Designed &amp; built with care.
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget(0, { duration: 2 })}
            className="group inline-flex items-center gap-2 text-white/70 hover:text-accent">
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-transform group-hover:-translate-y-1">
              <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
            </span>
          </button>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="footer-wordmark pointer-events-none select-none overflow-hidden px-4" aria-hidden="true">
        <p className="flex justify-center font-belanosima text-[19vw] font-bold leading-[0.78] text-white/[0.06]">
          {site.brand.split("").map((ch, i) => (
            <span key={i} className="footer-letter inline-block">
              {ch}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
