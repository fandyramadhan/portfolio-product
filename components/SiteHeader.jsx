"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { nav, site, socials } from "@/data/content";
import { getLenis, scrollToTarget } from "@/components/SmoothScroll";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const tl = useRef(null);

  // Hide on scroll down, show on scroll up; solid background after the hero.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > window.innerHeight * 0.6);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fullscreen menu timeline.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(menuRef.current, { clipPath: "inset(0 0 100% 0)", autoAlpha: 1 });
      gsap.set(".menu-link-inner", { yPercent: 110 });
      gsap.set(".menu-fade", { autoAlpha: 0, y: 20 });
      tl.current = gsap
        .timeline({ paused: true })
        .to(menuRef.current, {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.8,
          ease: "power4.inOut",
        })
        .to(
          ".menu-link-inner",
          { yPercent: 0, duration: 0.8, ease: "power4.out", stagger: 0.06 },
          "-=0.35",
        )
        .to(".menu-fade", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05 }, "-=0.6");
    }, menuRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      tl.current?.timeScale(1).play();
      lenis?.stop();
    } else {
      tl.current?.timeScale(1.6).reverse();
      lenis?.start();
    }
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Outside the menu, Lenis' `anchors` option handles #hash links itself.
  const go = (href) => (e) => {
    if (!open) return;
    e.preventDefault();
    setOpen(false);
    // wait for the menu to start closing so Lenis is running again
    setTimeout(() => scrollToTarget(href), 350);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-transform duration-500 ease-out ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}>
        <div
          className={`flex items-center justify-between px-6 py-5 transition-colors duration-500 sm:px-14 sm:py-6 lg:px-24 ${
            scrolled && !open ? "bg-hero/70 backdrop-blur-md" : "bg-transparent"
          }`}>
          <a
            href="#home"
            onClick={go("#home")}
            className="flex animate-slide-in-down items-center gap-2"
            style={{ animationDelay: "300ms" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-ipsum.svg" alt={site.brand} className="h-7 w-auto sm:h-8" />
          </a>

          <div
            className="flex animate-slide-in-down items-center gap-3 sm:gap-4"
            style={{ animationDelay: "300ms" }}>
            <a
              href="#contact"
              onClick={go("#contact")}
              className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.04] sm:inline-flex">
              Let&apos;s talk
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="group flex h-11 items-center gap-3 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:border-white/40">
              <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 block h-[2px] w-5 bg-current transition-all duration-500 ${
                    open ? "top-[5px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[2px] w-5 bg-current transition-all duration-500 ${
                    open ? "top-[5px] -rotate-45" : "top-[10px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ===== Fullscreen menu ===== */}
      <div
        ref={menuRef}
        className={`invisible fixed inset-0 z-[55] flex flex-col justify-between bg-[#0b0b0c] px-6 pb-10 pt-28 sm:px-14 lg:px-24 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}>
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[120px]" />

        <nav className="relative">
          <ul className="flex flex-col gap-1">
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <a
                  href={item.href}
                  onClick={go(item.href)}
                  tabIndex={open ? 0 : -1}
                  className="menu-link-inner group flex items-baseline gap-4 font-belanosima text-[13vw] font-bold uppercase leading-[0.95] text-white transition-colors hover:text-accent sm:text-[9vw] lg:text-[6.5vw]">
                  <span className="font-mono text-xs font-normal text-white/40 sm:text-sm">
                    0{i + 1}
                  </span>
                  <span className="transition-transform duration-500 group-hover:translate-x-4">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="menu-fade">
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">Say hello</p>
            <a
              href={`mailto:${site.email}`}
              tabIndex={open ? 0 : -1}
              className="mt-2 block text-xl font-semibold text-white hover:text-accent sm:text-2xl">
              {site.email}
            </a>
          </div>
          <ul className="menu-fade flex gap-5 text-sm font-medium text-white/70">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="hover:text-accent">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
