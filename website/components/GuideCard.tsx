import Link from "next/link";

interface GuideCardProps {
  title: string;
  slug: string;
  pillar: string;
  tldr: string;
  date: string;
}

const pillarLabels: Record<string, string> = {
  "start-here": "Start Here",
  "ai-that-works": "AI That Works",
  "prompts": "Prompts",
  "safety": "Safety",
  "real-examples": "Real Examples",
};

export default function GuideCard({ title, slug, pillar, tldr }: GuideCardProps) {
  return (
    <Link
      href={`/guides/${slug}`}
      className="block border border-brand-gray-100 rounded-[20px] p-8 no-underline transition-all duration-300 hover:border-brand-gray-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wider text-accent">
        {pillarLabels[pillar] || pillar}
      </span>
      <h3 className="font-display text-[1.1rem] font-semibold tracking-tight text-brand-gray-800 mt-2 mb-2">
        {title}
      </h3>
      <p className="text-[0.84rem] text-brand-gray-600 leading-relaxed line-clamp-2">
        {tldr}
      </p>
    </Link>
  );
}
