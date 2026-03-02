"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] backdrop-blur-[20px] backdrop-saturate-[180%] border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/88 border-brand-gray-100"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-8 flex items-center justify-between h-[52px]">
        <Link
          href="/"
          className={`font-display text-[1.05rem] font-bold tracking-tight no-underline transition-colors duration-300 ${
            scrolled ? "text-brand-gray-800" : "text-white/90"
          }`}
        >
          02ai<span className={scrolled ? "text-accent" : "text-[#3388ff]"}>.</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          <Link
            href="/guides"
            className={`text-[0.82rem] font-medium no-underline transition-colors duration-200 ${
              scrolled
                ? "text-brand-gray-600 hover:text-brand-gray-800"
                : "text-white/60 hover:text-white/95"
            }`}
          >
            Guides
          </Link>
          <Link
            href="/services"
            className={`text-[0.82rem] font-medium no-underline transition-colors duration-200 ${
              scrolled
                ? "text-brand-gray-600 hover:text-brand-gray-800"
                : "text-white/60 hover:text-white/95"
            }`}
          >
            Services
          </Link>
          <a
            href="#instagram"
            className="bg-accent hover:bg-accent-hover text-white text-[0.82rem] font-semibold px-[18px] py-[7px] rounded-full transition-all duration-200 hover:scale-[1.03] no-underline"
          >
            Follow on Instagram
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-[6px]"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-[1.5px] rounded-sm transition-all duration-300 ${
              scrolled ? "bg-brand-gray-800" : "bg-white/80"
            } ${menuOpen ? "rotate-45 translate-y-[3.25px]" : ""}`}
          />
          <span
            className={`block w-5 h-[1.5px] rounded-sm transition-all duration-300 ${
              scrolled ? "bg-brand-gray-800" : "bg-white/80"
            } ${menuOpen ? "-rotate-45 -translate-y-[3.25px]" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white/97 backdrop-blur-[20px] border-b border-brand-gray-100 px-8 py-6 flex flex-col gap-4">
          <Link href="/guides" onClick={() => setMenuOpen(false)} className="text-[0.82rem] font-medium text-brand-gray-600 no-underline">
            Guides
          </Link>
          <Link href="/services" onClick={() => setMenuOpen(false)} className="text-[0.82rem] font-medium text-brand-gray-600 no-underline">
            Services
          </Link>
          <a href="#instagram" className="bg-accent text-white text-[0.82rem] font-semibold px-[18px] py-[7px] rounded-full text-center no-underline">
            Follow on Instagram
          </a>
        </div>
      )}
    </nav>
  );
}
