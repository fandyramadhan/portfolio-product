"use client";

import {
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import Loader from "./Loader";

const SESSION_KEY = "codesign-loader-shown";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Wraps the page content. On the first visit of a session it plays the wordmark
 * loader, then reveals (mounts + fades in) the content. On repeat visits within
 * the same session it skips the loader entirely.
 */
export default function IntroGate({ children }: { children: ReactNode }) {
  const [revealed, setRevealed] = useState(false);
  const [skip, setSkip] = useState(false);
  const [veil, setVeil] = useState(true);

  // Decide before paint whether to skip, so repeat visits don't flash the overlay.
  useIsomorphicLayoutEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      setSkip(true);
      setRevealed(true);
    } else {
      document.body.style.overflow = "hidden";
    }
  }, []);

  const handleReveal = () => setRevealed(true); // phase 4 — content fades in
  const handleComplete = () => {
    sessionStorage.setItem(SESSION_KEY, "1");
    document.body.style.overflow = "";
    // Lets the smooth-scroll layer (Lenis) start once the overlay is gone.
    window.dispatchEvent(new Event("intro:complete"));
  };

  return (
    <>
      {!skip && <Loader onReveal={handleReveal} onComplete={handleComplete} />}
      {/* Placeholder keeps exactly one <main> landmark on the page while the
          loader runs; the real content (with its own <main>) replaces it. */}
      {revealed ? children : <main aria-busy="true" />}
      {/* Content fade-in: a page-coloured veil fades out over the content
          (same look as fading the content itself, but the text always keeps
          its real contrast). Removed once the fade is done. */}
      {revealed && veil && (
        <div
          aria-hidden="true"
          className="intro-veil pointer-events-none fixed inset-0 z-[65] bg-hero"
          onAnimationEnd={() => setVeil(false)}
        />
      )}
    </>
  );
}
