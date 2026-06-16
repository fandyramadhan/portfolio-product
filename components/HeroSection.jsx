import ScrambleText from "@/components/ScrambleText";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-hero text-white">
      {/* ===== Top Navigation ===== */}
      <nav className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-8 py-6 sm:px-14 sm:py-8 lg:px-24">
        <div
          className="flex animate-slide-in-down items-center gap-2"
          style={{ animationDelay: "300ms" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/logo-ipsum.svg"
            alt="logoipsum"
            className="h-7 w-auto sm:h-8"
          />
        </div>

        <button
          aria-label="Open menu"
          className="animate-slide-in-down text-2xl text-white transition-opacity hover:opacity-70 sm:text-3xl"
          style={{ animationDelay: "300ms" }}>
          <i className="fa-solid fa-bars" />
        </button>
      </nav>

      {/* ===== Giant PORTFOLIO text (behind the figure) ===== */}
      <h1 className="pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-[58%] justify-center px-8 sm:px-14 lg:px-24">
        <span
          className="block w-full animate-slide-in-up"
          style={{ animationDelay: "2100ms" }}>
          <ScrambleText
            text="PORTFOLIO"
            delay={2100}
            duration={1500}
            className="block w-full whitespace-nowrap text-center font-belanosima text-[15vw] font-bold leading-none tracking-tight text-white"
          />
        </span>
      </h1>

      {/* ===== Hero figure (in front of the text) ===== */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/img-hero.webp"
          alt="Creative designer"
          className="h-[88vh] max-h-[1100px] w-auto animate-fade-in object-contain object-bottom"
          style={{ animationDelay: "2700ms" }}
        />
      </div>

      {/* ===== Creative Design script (on top of everything, center) ===== */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-30 flex -translate-y-[185%] justify-center">
        <span className="block rotate-[354deg]">
          <span
            className="block animate-write font-dancing text-5xl font-semibold text-accent sm:text-6xl md:text-7xl"
            style={{ animationDelay: "3800ms" }}>
            Creative Design
          </span>
        </span>
      </div>

      {/* ===== Bottom row (shares the same horizontal gutter as the nav) ===== */}
      <div className="absolute inset-x-0 bottom-10 z-30 flex flex-col items-start justify-between gap-8 px-8 sm:bottom-14 sm:px-14 lg:flex-row lg:items-end lg:px-24">
        {/* Intro copy */}
        <div
          className="max-w-md animate-slide-in-left"
          style={{ animationDelay: "900ms" }}>
          <h2 className="font-inter text-xl font-bold tracking-tight text-white sm:text-2xl">
            Designing Digital Experiences
          </h2>
          <p className="mt-5 font-inter text-sm leading-relaxed text-white/60 sm:text-base">
            Creating modern interfaces, immersive visuals, and intelligent
            digital products that blend creativity with technology. Every
            project is crafted to deliver impact, clarity, and memorable user
            experiences.
          </p>
        </div>

        {/* About Me card */}
        <div
          className="flex w-[380px] max-w-full items-stretch gap-5 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-md animate-slide-in-right"
          style={{ animationDelay: "900ms" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img-about.webp"
            alt="About me"
            className="w-32 flex-shrink-0 self-stretch rounded-2xl object-cover"
          />

          <div className="flex flex-col justify-center py-1">
            <h3 className="font-inter text-lg font-bold text-white">About Me</h3>
            <p className="mt-1 font-inter text-sm leading-snug text-white/60">
              Passionate about creativity and always eager to learn new things.
            </p>

            <a
              href="#"
              className="group mt-4 inline-flex items-center gap-2 font-inter text-base font-medium text-white transition-opacity hover:opacity-70">
              See more
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
