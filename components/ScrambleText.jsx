"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*?/<>";

/**
 * Decodes `text` with a scramble effect: each character cycles through random
 * glyphs before settling, left-to-right, over `duration` ms after `delay` ms.
 */
export default function ScrambleText({
  text,
  duration = 1500,
  delay = 0,
  className,
}) {
  const [display, setDisplay] = useState(text);
  const [visible, setVisible] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    let rafId;
    let startTs = null;

    const tick = (now) => {
      if (startTs === null) startTs = now;
      const progress = Math.min((now - startTs) / duration, 1);
      const settled = Math.floor(progress * text.length);

      let out = "";
      for (let i = 0; i < text.length; i++) {
        if (text[i] === " ") out += " ";
        else if (i < settled) out += text[i];
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setDisplay(out);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    const startTimer = setTimeout(() => {
      setVisible(true);
      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(frame.current);
    };
  }, [text, duration, delay]);

  return (
    <span className={className} style={{ opacity: visible ? 1 : 0 }}>
      {display}
    </span>
  );
}
