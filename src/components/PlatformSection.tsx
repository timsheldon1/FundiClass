"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const IMG = {
  bridge:  "https://static.vecteezy.com/system/resources/previews/025/486/041/non_2x/illuminated-cityscape-reflects-on-water-under-suspension-bridge-generated-by-ai-free-photo.jpg",
  autumn:  "https://static.vecteezy.com/system/resources/previews/028/299/079/non_2x/a-mesmerizing-late-autumn-cityscape-where-glistening-skyscrapers-meet-fiery-foliage-creating-a-stunning-contrast-of-urban-energy-and-natural-beauty-photo.jpg",
  georgia: "https://static.vecteezy.com/system/resources/previews/024/265/765/non_2x/sighnaghi-ancient-city-of-georgia-photo.jpg",
};

const COLS = [
  {
    cardFirst: false,
    card: { bg: "bg-orange-500",  tc: "text-zinc-900", title: "Technical Trades",     sub: "Fix it. Build it. Power it.",       desc: "Phone repair, solar installation, EV tuk-tuk mechanics. Skills that earn daily in Kenya's gig economy." },
    img:  { src: IMG.bridge,  alt: "Technical trades" },
  },
  {
    cardFirst: true,
    card: { bg: "bg-green-500",   tc: "text-zinc-900", title: "Agribusiness",          sub: "Grow it. Sell it. Scale it.",       desc: "Hydroponic farming, poultry rearing, greenhouse management. Turn your shamba into a thriving operation." },
    img:  { src: IMG.autumn,  alt: "Agribusiness" },
  },
  {
    cardFirst: false,
    card: { bg: "bg-yellow-400",  tc: "text-zinc-900", title: "Business & Digital",    sub: "Hustle smarter. Earn more.",        desc: "M-Pesa bookkeeping, digital marketing, Kamukunji sourcing. Modern tools for Kenya's street entrepreneurs." },
    img:  { src: IMG.georgia, alt: "Business skills" },
  },
  {
    cardFirst: true,
    card: { bg: "bg-zinc-900",    tc: "text-white",     title: "NITA Certified",        sub: "Recognized. Proven. Official.",     desc: "Every course feeds a National Industrial Training Authority pathway — credentials Kenya's employers actually recognize." },
    img:  { src: IMG.bridge,  alt: "NITA certification" },
  },
  {
    cardFirst: false,
    card: { bg: "bg-amber-400",   tc: "text-zinc-900", title: "Solar Installation",    sub: "Power homes. Power futures.",       desc: "Off-grid solar design, panel mounting, battery banks, and MPPT configuration for Kenya's growing clean-energy market." },
    img:  { src: IMG.autumn,  alt: "Solar installation" },
  },
  {
    cardFirst: true,
    card: { bg: "bg-rose-500",    tc: "text-white",     title: "Motorcycle & EV",       sub: "Boda bodas never stop.",            desc: "Engine overhauls, electrical diagnosis, and EV tuk-tuk basics for Kenya's 2M+ motorcycle economy." },
    img:  { src: IMG.georgia, alt: "Motorcycle mechanics" },
  },
  {
    cardFirst: false,
    card: { bg: "bg-violet-500",  tc: "text-white",     title: "M-Pesa Bookkeeping",   sub: "Track it. Grow it. Keep it.",       desc: "Turn your M-Pesa statement into a business intelligence tool — no laptop or finance degree required." },
    img:  { src: IMG.bridge,  alt: "M-Pesa bookkeeping" },
  },
  {
    cardFirst: true,
    card: { bg: "bg-sky-400",     tc: "text-zinc-900", title: "Digital Marketing",     sub: "Sell more. Spend less.",            desc: "WhatsApp catalogs, Facebook Marketplace, Google Business, and SMS campaigns — tools already on your phone." },
    img:  { src: IMG.autumn,  alt: "Digital marketing" },
  },
];

type CardProps = { c: (typeof COLS)[0]["card"]; mobile?: boolean };

function ColCard({ c, mobile = false }: CardProps) {
  const subTc = c.tc === "text-white" ? "text-white/65" : "text-zinc-800";
  const descTc = c.tc === "text-white" ? "text-white/50" : "text-zinc-700/80";
  return (
    <div
      className={`${c.bg} rounded-3xl h-full flex flex-col justify-between ${mobile ? "p-6" : "p-8"}`}
    >
      <div>
        <h3 className={`${mobile ? "text-xl" : "text-2xl"} font-black leading-tight ${c.tc}`}>
          {c.title}
        </h3>
        <p className={`font-bold ${mobile ? "text-xs" : "text-sm"} mt-1.5 ${subTc}`}>{c.sub}</p>
      </div>
      <p className={`${mobile ? "text-xs" : "text-sm"} leading-relaxed mt-3 ${descTc}`}>
        {c.desc}
      </p>
    </div>
  );
}

export default function PlatformSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    let rafId = 0;

    const apply = () => {
      if (!mql.matches) return;
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      const rect = wrapper.getBoundingClientRect();
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const maxX = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = `translateX(-${progress * maxX}px)`;
    };

    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(apply);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    apply();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="platform" className="bg-[#f5f1eb]">
      {/* Section header — sits above the scroll zone */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-10">
        <p className="text-orange-500 text-sm font-bold uppercase tracking-widest mb-4">
          The Platform
        </p>
        <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 leading-tight max-w-xl">
          Where your hustle<br />meets education.
        </h2>
      </div>

      {/* ── Mobile: drag-scroll ── */}
      <div className="lg:hidden overflow-x-auto scrollbar-hidden pb-16 px-6">
        <div className="flex gap-4" style={{ width: "max-content" }}>
          {COLS.map((col, i) => (
            <div
              key={i}
              className="shrink-0 flex flex-col gap-4"
              style={{ width: "300px", height: "460px" }}
            >
              {col.cardFirst ? (
                <>
                  <div className="shrink-0" style={{ height: "calc(40% - 8px)" }}>
                    <ColCard c={col.card} mobile />
                  </div>
                  <div className="relative rounded-3xl overflow-hidden flex-1 min-h-0">
                    <Image
                      src={col.img.src}
                      alt={col.img.alt}
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="relative rounded-3xl overflow-hidden flex-1 min-h-0">
                    <Image
                      src={col.img.src}
                      alt={col.img.alt}
                      fill
                      className="object-cover"
                      sizes="300px"
                    />
                  </div>
                  <div className="shrink-0" style={{ height: "calc(40% - 8px)" }}>
                    <ColCard c={col.card} mobile />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Desktop: scroll-pinned horizontal pan ── */}
      <div ref={wrapperRef} className="hidden lg:block" style={{ height: "290vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden flex items-center">
          <div
            ref={trackRef}
            className="flex gap-5 px-10 will-change-transform"
          >
            {COLS.map((col, i) => (
              <div
                key={i}
                className="shrink-0 flex flex-col gap-4"
                style={{ width: "calc((100vw - 120px) / 3)", height: "78vh" }}
              >
                {col.cardFirst ? (
                  <>
                    <div className="shrink-0" style={{ height: "calc(38% - 8px)" }}>
                      <ColCard c={col.card} />
                    </div>
                    <div className="relative rounded-3xl overflow-hidden flex-1 min-h-0">
                      <Image
                        src={col.img.src}
                        alt={col.img.alt}
                        fill
                        className="object-cover"
                        sizes="calc((100vw - 120px) / 3)"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative rounded-3xl overflow-hidden flex-1 min-h-0">
                      <Image
                        src={col.img.src}
                        alt={col.img.alt}
                        fill
                        className="object-cover"
                        sizes="calc((100vw - 120px) / 3)"
                      />
                    </div>
                    <div className="shrink-0" style={{ height: "calc(38% - 8px)" }}>
                      <ColCard c={col.card} />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
