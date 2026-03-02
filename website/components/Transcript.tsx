"use client";

import { useState } from "react";

interface TranscriptProps {
  children: React.ReactNode;
}

export default function Transcript({ children }: TranscriptProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-brand-gray-100 mt-12 pt-8">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 font-display text-[0.88rem] font-semibold text-brand-gray-600 hover:text-brand-gray-800 transition-colors duration-200 bg-transparent border-none cursor-pointer`}
      >
        <span className={`inline-block transition-transform duration-200 ${open ? "rotate-90" : ""}`}>&#9654;</span>
        Full Transcript
      </button>
      {open && (
        <div className="mt-6 text-[0.88rem] text-brand-gray-600 leading-relaxed space-y-4">
          {children}
        </div>
      )}
    </div>
  );
}
