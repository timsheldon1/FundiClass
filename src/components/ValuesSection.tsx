"use client";

import { useState } from "react";
import Image from "next/image";

const cards = [
  {
    num: "1",
    label: "For Fundis",
    bg: "bg-yellow-400",
    desc: "Content in Sheng, English, and Kiswahili — made for Kenya's informal workers, not imported from Silicon Valley.",
    bullets: [
      "Sheng & Kiswahili content",
      "Low-end Android optimised",
      "Street-first curriculum",
      "Jua Kali sector focus",
    ],
    img: {
      src: "https://static.vecteezy.com/system/resources/previews/025/486/041/non_2x/illuminated-cityscape-reflects-on-water-under-suspension-bridge-generated-by-ai-free-photo.jpg",
      alt: "For Kenya's fundis",
    },
  },
  {
    num: "2",
    label: "By Design",
    bg: "bg-green-500",
    desc: "Every choice — offline cache, M-Pesa, WhatsApp — was made for real Kenyan constraints, not wishful connectivity.",
    bullets: [
      "Full offline video cache",
      "M-Pesa STK Push payments",
      "WhatsApp micro-quizzes",
      "Works on 2G / 3G data",
    ],
    img: {
      src: "https://static.vecteezy.com/system/resources/previews/028/299/079/non_2x/a-mesmerizing-late-autumn-cityscape-where-glistening-skyscrapers-meet-fiery-foliage-creating-a-stunning-contrast-of-urban-energy-and-natural-beauty-photo.jpg",
      alt: "Built by design",
    },
  },
  {
    num: "3",
    label: "With Kenya",
    bg: "bg-sky-400",
    desc: "NITA-pathway certification, Kamukunji sourcing, Gikomba hustle. Built on the ground you already stand on.",
    bullets: [
      "NITA certification pathway",
      "Kamukunji & Gikomba focus",
      "Nairobi-first content",
      "County-wide expansion",
    ],
    img: {
      src: "https://static.vecteezy.com/system/resources/previews/024/265/765/non_2x/sighnaghi-ancient-city-of-georgia-photo.jpg",
      alt: "Built with Kenya",
    },
  },
];

const COL_H  = 560;  // total column height px
const GAP    = 16;   // gap-4 between cards
const AVAIL  = COL_H - GAP;

const TOP_DEFAULT  = 148;
const TOP_EXPANDED = 268;
const TOP_COLLAPSED = 80;

type HoverState = { col: number; part: "top" | "bottom" } | null;

export default function ValuesSection() {
  const [hovered, setHovered] = useState<HoverState>(null);

  const heights = (colIdx: number) => {
    const isThisCol = hovered?.col === colIdx;
    if (!isThisCol) return { top: TOP_DEFAULT, bottom: AVAIL - TOP_DEFAULT };
    if (hovered!.part === "top")    return { top: TOP_EXPANDED,  bottom: AVAIL - TOP_EXPANDED };
    return                                  { top: TOP_COLLAPSED, bottom: AVAIL - TOP_COLLAPSED };
  };

  return (
    <section id="about" className="py-24 px-6 lg:px-10 bg-[#f5f1eb]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-orange-500 text-sm font-bold uppercase tracking-widest mb-4">
            What Defines Us
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 leading-tight">
            Not just a learning app.<br />A statement.
          </h2>
        </div>

        {/* 3-column grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {cards.map((c, i) => {
            const { top: topH, bottom: botH } = heights(i);
            const topHovered   = hovered?.col === i && hovered.part === "top";
            const botHovered   = hovered?.col === i && hovered.part === "bottom";

            return (
              <div key={c.num} className="flex flex-col gap-4" style={{ height: `${COL_H}px` }}>

                {/* ── Top: text card — grows on hover ── */}
                <div
                  className={`${c.bg} relative overflow-hidden rounded-3xl shrink-0 cursor-pointer p-6`}
                  style={{
                    height: `${topH}px`,
                    transition: "height 0.45s cubic-bezier(0.4,0,0.2,1)",
                  }}
                  onMouseEnter={() => setHovered({ col: i, part: "top" })}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Decorative background number */}
                  <span
                    aria-hidden
                    className="absolute -bottom-3 -right-2 text-[7rem] font-black leading-none select-none pointer-events-none"
                    style={{ color: "rgba(0,0,0,0.07)" }}
                  >
                    0{c.num}
                  </span>

                  {/* Default: number pill + label */}
                  <div
                    className="flex items-center gap-3"
                    style={{
                      opacity: topHovered ? 0 : 1,
                      transition: "opacity 0.2s ease",
                      position: topHovered ? "absolute" : "relative",
                    }}
                  >
                    <span className="w-7 h-7 rounded-full bg-zinc-900 flex items-center justify-center text-white text-xs font-black shrink-0">
                      {c.num}
                    </span>
                    <h3 className="text-lg font-black text-zinc-900 leading-snug">{c.label}</h3>
                  </div>

                  {/* Expanded: full editorial layout */}
                  <div
                    className="flex flex-col h-full"
                    style={{
                      opacity: topHovered ? 1 : 0,
                      transform: topHovered ? "translateY(0)" : "translateY(8px)",
                      transition: "opacity 0.3s ease 0.05s, transform 0.3s ease 0.05s",
                    }}
                  >
                    {/* Title row */}
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-7 h-7 rounded-full bg-zinc-900 flex items-center justify-center text-white text-xs font-black shrink-0">
                        {c.num}
                      </span>
                      <h3 className="text-xl font-black text-zinc-900 leading-tight">{c.label}</h3>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-zinc-800/70 leading-relaxed mb-5 flex-1">{c.desc}</p>

                    {/* Feature chips — 2 × 2 grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {c.bullets.map((b) => (
                        <span
                          key={b}
                          className="bg-black/10 text-zinc-900 text-xs font-bold px-3 py-2 rounded-2xl text-center leading-snug"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── Bottom: image only — grows on hover ── */}
                <div
                  className="relative overflow-hidden rounded-3xl cursor-pointer"
                  style={{
                    height: `${botH}px`,
                    transition: "height 0.45s cubic-bezier(0.4,0,0.2,1)",
                  }}
                  onMouseEnter={() => setHovered({ col: i, part: "bottom" })}
                  onMouseLeave={() => setHovered(null)}
                >
                  <Image
                    src={c.img.src}
                    alt={c.img.alt}
                    fill
                    className="object-cover"
                    style={{
                      transform: botHovered ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.5s ease",
                    }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
