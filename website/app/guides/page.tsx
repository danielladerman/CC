import { Suspense } from "react";
import { getAllGuides } from "@/lib/guides";
import GuideCard from "@/components/GuideCard";
import PillarFilter from "@/components/PillarFilter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guides — 02ai",
  description: "Learn AI step by step. Practical guides with video, key steps, and real examples.",
};

interface PageProps {
  searchParams: Promise<{ pillar?: string }>;
}

export default async function GuidesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const pillar = params.pillar;
  const allGuides = await getAllGuides();
  const guides = pillar ? allGuides.filter((g) => g.pillar === pillar) : allGuides;
  const sorted = guides.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <main className="pt-[120px] pb-[140px] px-8">
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight mb-4">Guides</h1>
          <p className="text-[1rem] text-brand-gray-600 max-w-[480px] mx-auto">Learn AI step by step. No fluff.</p>
        </div>
        <Suspense fallback={null}>
          <PillarFilter />
        </Suspense>
        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sorted.map((guide) => (
              <GuideCard key={guide.slug} title={guide.title} slug={guide.slug} pillar={guide.pillar} tldr={guide.tldr[0]} date={guide.date} />
            ))}
          </div>
        ) : (
          <p className="text-center text-brand-gray-400 py-20">
            {pillar ? "No guides in this category yet. Check back soon." : "Guides coming soon. Follow along for updates."}
          </p>
        )}
      </div>
    </main>
  );
}
