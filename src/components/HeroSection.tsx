import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-white">
      {/* ── Background blob ────────────────────────────────────────────── */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_120%_90%_at_60%_-10%,_#d4edcc_0%,_#eaf5e4_40%,_transparent_70%)]
        "
      />

      {/* ── Nav / Logo ─────────────────────────────────────────────────── */}
      <nav className="relative z-10 flex items-center px-6 pt-6 md:px-16 md:pt-10">
        <Image
          src="/logo.svg"
          alt="StockUp"
          width={140}
          height={40}
          priority
          className="h-10 w-auto"
        />
      </nav>

      {/* ── Hero body ──────────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-12 md:flex-row md:items-center md:gap-0 md:px-16 md:py-20 lg:py-28">
        {/* Left column */}
        <div className="flex flex-1 flex-col items-start gap-6">
          <h1
            className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: "#00331C" }}
          >
            The Revolution <br className="hidden sm:block" />
            of Food Distribution
          </h1>

          <p className="max-w-md text-base leading-relaxed text-gray-600 md:text-lg">
            Bringing the local market closer to the people — browse thousands of
            food options, compare prices, and get the best deals without the
            market stress.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="
                flex items-center gap-2 rounded-lg px-5 py-3
                text-sm font-semibold text-white transition-opacity hover:opacity-90
              "
              style={{ backgroundColor: "#76C242" }}
            >
              {/* Play Store icon */}
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5 shrink-0"
              >
                <path d="M3.18 23.76A1.99 1.99 0 0 1 2 22V2c0-.75.43-1.41 1.18-1.76L13.29 12 3.18 23.76zM15.46 9.73l-2.3-2.3L4.63.94A1.99 1.99 0 0 1 6 .5c.36 0 .72.1 1.04.3l11.17 6.44-2.75 2.49zM20.5 12c0 .52-.26 1.01-.71 1.28l-2.61 1.5-2.67-2.78 2.67-2.78 2.61 1.5c.45.27.71.76.71 1.28zM4.63 23.06l8.53-8.49 2.3-2.3 2.75 2.49L7.04 21.2A2.03 2.03 0 0 1 6 21.5c-.49 0-.96-.16-1.37-.44z" />
              </svg>
              Download on Playstore
            </a>

            <a
              href="#"
              className="
                flex items-center gap-2 rounded-lg px-5 py-3
                text-sm font-semibold text-white transition-opacity hover:opacity-90
              "
              style={{ backgroundColor: "#76C242" }}
            >
              {/* Apple icon */}
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5 shrink-0"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Download on iOS
            </a>
          </div>
        </div>

        {/* Right column — phone mockup */}
        <div className="relative flex flex-1 items-center justify-center md:justify-end">
          {/* Background circle */}
          <div
            className="relative flex h-[340px] w-[340px] items-center justify-center rounded-full md:h-[440px] md:w-[440px] lg:h-[520px] lg:w-[520px]"
            style={{ backgroundColor: "#CAE2C8" }}
          >
            {/* Phone mockup */}
            <div className="relative z-10 h-[280px] w-[140px] md:h-[380px] md:w-[190px] lg:h-[440px] lg:w-[220px]">
              <Image
                src="/phone-mockup.svg"
                alt="StockUp app on phone"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Groceries overlay — bottom-right */}
            <div className="absolute -bottom-6 -right-6 z-20 h-[140px] w-[140px] md:h-[180px] md:w-[180px]">
              <Image
                src="/groceries.svg"
                alt="Fresh groceries"
                fill
                className="object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
