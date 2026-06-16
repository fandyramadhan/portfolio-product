"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(useGSAP, CustomEase);

const BRAND = "CODESIGN";

type LoaderProps = {
  /** Fires at the start of phase 4 (overlay wipe) so the page can fade in. */
  onReveal: () => void;
  /** Fires once the overlay has fully wiped away. */
  onComplete: () => void;
};

export default function Loader({ onReveal, onComplete }: LoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Honour real elapsed time even after a stalled first paint.
      gsap.ticker.lagSmoothing(0);

      // cubic-bezier(0.76, 0, 0.24, 1) expressed as an SVG path for CustomEase
      const brandEase = CustomEase.create("brandEase", "M0,0 C0.76,0 0.24,1 1,1");

      // Initial state (set by GSAP so it fully owns the transform — no conflict
      // with an inline `transform`, which would otherwise stack and hide them).
      gsap.set(".loader-letter", { yPercent: 110 });
      gsap.set(".loader-wordmark", { autoAlpha: 1 });
      gsap.set(".loader-line", { width: "0%" });

      const tl = gsap.timeline();

      // Phase 1 (0s → 0.8s): letters slide UP one by one
      tl.to(
        ".loader-letter",
        { yPercent: 0, duration: 0.6, ease: brandEase, stagger: 0.07 },
        0,
      );

      // Phase 2 (0.8s → 1.6s): hold — underline draws under the wordmark
      tl.to(
        ".loader-line",
        { width: "100%", duration: 0.5, ease: "power3.out" },
        0.8,
      );

      // Phase 3 (1.6s → 2.1s): letters slide DOWN and out
      tl.to(
        ".loader-letter",
        { yPercent: 110, duration: 0.4, ease: brandEase, stagger: 0.05 },
        1.6,
      );

      // Phase 4 (2.0s → 2.7s): overlay wipes away, page content fades in
      tl.add(onReveal, 2.0);
      tl.to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.7,
          ease: "power4.inOut",
          onComplete,
        },
        2.0,
      );
    },
    { scope: overlayRef },
  );

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
    >
      <div className="relative">
        <h1 className="loader-wordmark flex font-semibold leading-none tracking-widest text-white opacity-0 text-[80px] md:text-[120px]">
          {BRAND.split("").map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <span className="loader-letter inline-block will-change-transform">
                {ch}
              </span>
            </span>
          ))}
        </h1>

        {/* Underline */}
        <span
          className="loader-line absolute -bottom-2 left-0 block h-[2px] bg-white"
          style={{ width: 0 }}
        />
      </div>
    </div>
  );
}
