"use client";

import { useState } from "react";
import Image from "next/image";

const slides = [
  {
    large: {
      src: "https://static.vecteezy.com/system/resources/previews/028/299/079/non_2x/a-mesmerizing-late-autumn-cityscape-where-glistening-skyscrapers-meet-fiery-foliage-creating-a-stunning-contrast-of-urban-energy-and-natural-beauty-photo.jpg",
      alt: "Study anywhere, offline",
      label: "Offline Learning",
    },
    small: {
      src: "https://static.vecteezy.com/system/resources/previews/024/265/765/non_2x/sighnaghi-ancient-city-of-georgia-photo.jpg",
      alt: "Pay via M-Pesa",
      label: "M-Pesa Ready",
    },
  },
  {
    large: {
      src: "https://static.vecteezy.com/system/resources/previews/025/486/041/non_2x/illuminated-cityscape-reflects-on-water-under-suspension-bridge-generated-by-ai-free-photo.jpg",
      alt: "WhatsApp micro-quizzes",
      label: "WhatsApp Quizzes",
    },
    small: {
      src: "https://static.vecteezy.com/system/resources/previews/028/299/079/non_2x/a-mesmerizing-late-autumn-cityscape-where-glistening-skyscrapers-meet-fiery-foliage-creating-a-stunning-contrast-of-urban-energy-and-natural-beauty-photo.jpg",
      alt: "NITA certification pathway",
      label: "NITA Certified",
    },
  },
];

export default function FeatureCard() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const slide = slides[current];

  return (
    <div className="bg-[#0f0f0f] rounded-3xl overflow-hidden flex flex-col lg:flex-row">

      {/* Left: text */}
      <div className="lg:w-72 shrink-0 flex flex-col justify-between p-8 lg:p-10 gap-8">
        <div>
          <h2 className="text-3xl lg:text-4xl font-black text-white leading-tight mb-5">
            One platform.<br />An entire<br />career.
          </h2>
          <p className="text-white/45 text-sm leading-relaxed">
            Cache once at any hotspot. Pay once via M-Pesa. Study offline for
            weeks — and earn NITA micro-certificates Kenya&apos;s employers recognize.
          </p>
        </div>
        <a
          href="#waitlist"
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/18 text-white font-bold px-6 py-3 rounded-full text-sm w-fit transition-colors"
        >
          Join Waitlist ↗
        </a>
      </div>

      {/* Right: two photos + nav arrows */}
      <div className="flex-1 flex gap-3 p-3 pl-0 min-w-0">

        {/* Large photo — all slides stacked, crossfade */}
        <div className="relative flex-1 rounded-2xl overflow-hidden h-64 lg:h-auto" style={{ minHeight: "280px" }}>
          {slides.map((s, i) => (
            <div
              key={s.large.src}
              className="absolute inset-0"
              style={{ opacity: i === current ? 1 : 0, transition: "opacity 0.65s ease-in-out" }}
            >
              <Image src={s.large.src} alt={s.large.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
            </div>
          ))}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap z-10">
            <span className="bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-full transition-all duration-300">
              {slides[current].large.label}
            </span>
          </div>
        </div>

        {/* Narrow photo — all slides stacked, crossfade */}
        <div className="relative w-40 lg:w-48 shrink-0 rounded-2xl overflow-hidden" style={{ minHeight: "280px" }}>
          {slides.map((s, i) => (
            <div
              key={s.small.src}
              className="absolute inset-0"
              style={{ opacity: i === current ? 1 : 0, transition: "opacity 0.65s ease-in-out" }}
            >
              <Image src={s.small.src} alt={s.small.alt} fill className="object-cover" sizes="192px" />
            </div>
          ))}
          <div className="absolute top-4 right-3 z-10">
            <span className="bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full transition-all duration-300">
              {slides[current].small.label}
            </span>
          </div>
        </div>

        {/* Nav arrows */}
        <div className="flex flex-col items-center justify-center gap-3 shrink-0 pr-2">
          <button
            onClick={next}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/22 flex items-center justify-center text-white text-sm transition-colors"
          >
            →
          </button>
          <div className="w-px h-4 bg-white/20" />
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/22 flex items-center justify-center text-white text-sm transition-colors"
          >
            ←
          </button>
        </div>

      </div>
    </div>
  );
}
