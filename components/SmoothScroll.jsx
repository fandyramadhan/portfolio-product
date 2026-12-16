"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const INTRO_DONE_EVENT = "intro:complete";

/** The active Lenis instance (null on reduced-motion or before mount). */
export function getLenis() {
  return typeof window !== "undefined" ? window.__lenis ?? null : null;
}

/** Scroll to a selector / element / number using Lenis when available. */
export function scrollToTarget(target, opts = {}) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset: 0, duration: 1.4, ...opts });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else el?.scrollIntoView({ behavior: "smooth" });
}

/**
 * Lenis smooth scrolling wired into GSAP's ticker + ScrollTrigger, plus a
 * site-wide `[data-reveal]` fade/slide-up on scroll.
 */
export default function SmoothScroll({ children }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis = null;
    let tick = null;

    if (!reduce) {
      lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 1,
        anchors: { offset: 0, duration: 1.4 },
      });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // While the intro loader is still on screen, keep the page locked.
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
        const start = () => lenis?.start();
        window.addEventListener(INTRO_DONE_EVENT, start, { once: true });
      }
    }

    // Generic reveal for anything marked with data-reveal.
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray("[data-reveal]");
      if (reduce) return;
      gsap.set(items, { autoAlpha: 0, y: 48 });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: true,
          }),
      });
    });

    // Scroll parallax for anything with data-speed (e.g. floating shapes).
    const parallax = gsap.context(() => {
      if (reduce) return;
      gsap.utils.toArray("[data-speed]").forEach((el) => {
        const speed = parseFloat(el.dataset.speed) || 0.2;
        gsap.fromTo(
          el,
          { y: () => window.innerHeight * speed * 0.5 },
          {
            y: () => -window.innerHeight * speed * 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    // Recalculate trigger positions whenever the page height changes
    // (images/fonts loading, accordions opening, ...).
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    ro.observe(document.body);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      ctx.revert();
      parallax.revert();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = null;
    };
  }, []);

  return children;
}
