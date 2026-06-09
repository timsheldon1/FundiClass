"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="font-black text-xl tracking-tight">
          <span className="text-orange-500">Fundi</span>
          <span className={scrolled ? "text-zinc-900" : "text-white"} style={{ transition: "color 0.3s" }}>Class</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {[
            { label: "Courses",      href: "#courses" },
            { label: "How It Works", href: "#how-it-works" },
            { label: "About",        href: "#about" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors duration-200 hover:text-orange-500"
              style={{ color: scrolled ? "#52525b" : "rgba(255,255,255,0.75)" }}
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#waitlist"
          className="btn text-sm font-bold px-5 py-2.5 rounded-full transition-colors"
          style={{
            backgroundColor: scrolled ? "#f97316" : "rgba(255,255,255,0.15)",
            color: "white",
          }}
        >
          Join Waitlist
        </a>
      </div>
    </nav>
  );
}
