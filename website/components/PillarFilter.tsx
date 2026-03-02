"use client";

import { useRouter, useSearchParams } from "next/navigation";

const pillars = [
  { id: "all", label: "All" },
  { id: "start-here", label: "Start Here" },
  { id: "ai-that-works", label: "AI That Works" },
  { id: "prompts", label: "Prompts" },
  { id: "safety", label: "Safety" },
  { id: "real-examples", label: "Real Examples" },
];

export default function PillarFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("pillar") || "all";

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-16">
      {pillars.map((p) => (
        <button
          key={p.id}
          onClick={() => router.push(p.id === "all" ? "/guides" : `/guides?pillar=${p.id}`, { scroll: false })}
          className={`font-display text-[0.78rem] font-semibold px-4 py-2 rounded-full transition-all duration-200 border cursor-pointer ${
            active === p.id
              ? "bg-accent text-white border-accent"
              : "bg-transparent text-brand-gray-600 border-brand-gray-200 hover:border-accent hover:text-accent"
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
