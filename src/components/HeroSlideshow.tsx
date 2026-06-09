"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const slides = [
  {
    src: "https://static.vecteezy.com/system/resources/previews/025/486/041/non_2x/illuminated-cityscape-reflects-on-water-under-suspension-bridge-generated-by-ai-free-photo.jpg",
    alt: "Illuminated cityscape reflected on water under a suspension bridge",
  },
  {
    src: "https://static.vecteezy.com/system/resources/previews/028/299/079/non_2x/a-mesmerizing-late-autumn-cityscape-where-glistening-skyscrapers-meet-fiery-foliage-creating-a-stunning-contrast-of-urban-energy-and-natural-beauty-photo.jpg",
    alt: "Late autumn cityscape with skyscrapers and fiery foliage",
  },
  {
    src: "https://static.vecteezy.com/system/resources/previews/024/265/765/non_2x/sighnaghi-ancient-city-of-georgia-photo.jpg",
    alt: "Sighnaghi ancient city of Georgia",
  },
];

const INTERVAL_MS = 5000;

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-3xl min-h-105 lg:min-h-0">
      {/* Slides — stacked, crossfade via opacity */}
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </div>
      ))}

      {/* Dark gradient overlay — bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none" />

      {/* Stats overlay — bottom left */}
      <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
        <div className="grid grid-cols-3 gap-4 mb-5">
          {[
            { v: "8+",      l: "Skill tracks" },
            { v: "KES 150", l: "From" },
            { v: "NITA",    l: "Certification" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-xl sm:text-2xl font-black text-white leading-tight">{s.v}</div>
              <div className="text-xs text-white/50 font-medium mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <div
              key={i}
              className="h-1 rounded-full transition-all duration-500"
              style={{
                width: i === current ? "24px" : "6px",
                backgroundColor: i === current ? "white" : "rgba(255,255,255,0.35)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
