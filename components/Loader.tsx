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

      // Phases 1–2 run as CSS animations from the first paint (globals.css):
      //   Phase 1 (0s → 0.8s): letters slide UP one by one
      //   Phase 2 (0.8s → 1.6s): hold — underline draws under the wordmark
      // The timeline below starts at the same clock as those CSS animations,
      // so phases 3–4 keep their original timing.
      const cssAnim = overlayRef.current
        ?.querySelector(".loader-letter")
        ?.getAnimations()[0];
      const elapsed = Math.min(Number(cssAnim?.currentTime ?? 0) / 1000, 1.6);

      const tl = gsap.timeline();

      // Hand the letters and the line from CSS over to GSAP (no visual jump:
      // both CSS animations have finished by now and end on these values).
      tl.set(".loader-letter", { animation: "none", yPercent: 0 }, 1.6);
      tl.set(".loader-line", { animation: "none", width: "100%" }, 1.6);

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

      tl.time(elapsed);
    },
    { scope: overlayRef },
  );

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
    >
      <div className="relative">
        <div aria-hidden="true" className="loader-wordmark flex font-semibold leading-none tracking-widest text-white text-[80px] md:text-[120px]">
          {BRAND.split("").map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <span
                className="loader-letter inline-block will-change-transform"
                style={{ "--i": i } as React.CSSProperties}>
                {ch}
              </span>
            </span>
          ))}
        </div>

        {/* Underline */}
        <span
          className="loader-line absolute -bottom-2 left-0 block h-[2px] bg-white"
        />
      </div>
    </div>
  );
}
