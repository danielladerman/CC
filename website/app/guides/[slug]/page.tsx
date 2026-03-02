import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllGuides, getGuideBySlug } from "@/lib/guides";
import VideoEmbed from "@/components/VideoEmbed";
import Transcript from "@/components/Transcript";
import GuideCard from "@/components/GuideCard";
import { MDXRemote } from "next-mdx-remote/rsc";

const pillarLabels: Record<string, string> = {
  "start-here": "Start Here",
  "ai-that-works": "AI That Works",
  prompts: "Prompts",
  safety: "Safety",
  "real-examples": "Real Examples",
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const guides = await getAllGuides();
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: `${guide.title} — 02ai Guides`,
    description: guide.tldr.join(" "),
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) notFound();

  const allGuides = await getAllGuides();
  const relatedGuides = allGuides.filter((g) => guide.relatedGuides.includes(g.slug));

  const transcriptSplit = guide.content.split(/^## Full Transcript$/m);
  const articleContent = transcriptSplit[0];
  const transcriptContent = transcriptSplit[1] || null;

  return (
    <main className="pt-[120px] pb-[140px] px-8">
      <div className="max-w-[720px] mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link href="/guides" className="text-[0.82rem] text-brand-gray-400 hover:text-accent no-underline transition-colors duration-200">
            &larr; Back to Guides
          </Link>
          <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wider text-accent">
            {pillarLabels[guide.pillar] || guide.pillar}
          </span>
        </div>

        <h1 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-tight leading-tight mb-8">
          {guide.title}
        </h1>

        {guide.video && <VideoEmbed url={guide.video} />}

        <div className="bg-brand-gray-50 border border-brand-gray-100 rounded-[12px] p-6 mb-10">
          <h2 className="font-display text-[0.82rem] font-semibold uppercase tracking-wider text-brand-gray-800 mb-3">TL;DR</h2>
          <ul className="space-y-2">
            {guide.tldr.map((item, i) => (
              <li key={i} className="text-[0.88rem] text-brand-gray-600 leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-accent">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <article className="[&_h2]:font-display [&_h2]:text-[1.3rem] [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-[0.92rem] [&_p]:leading-relaxed [&_p]:text-brand-gray-600 [&_p]:mb-4 [&_code]:bg-brand-gray-50 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[0.85rem] [&_pre]:bg-brand-gray-50 [&_pre]:p-4 [&_pre]:rounded-[12px] [&_pre]:overflow-x-auto [&_pre]:mb-6 [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:text-brand-gray-600 [&_blockquote]:italic [&_ul]:space-y-1 [&_ul]:mb-4 [&_li]:text-[0.92rem] [&_li]:text-brand-gray-600 [&_a]:text-[#1e40af] [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2 [&_a]:decoration-[#1e40af]/30 hover:[&_a]:decoration-[#1e40af] [&_a]:transition-colors">
          <MDXRemote source={articleContent} />
        </article>

        {transcriptContent && (
          <Transcript>
            <MDXRemote source={transcriptContent} />
          </Transcript>
        )}

        {relatedGuides.length > 0 && (
          <div className="border-t border-brand-gray-100 mt-12 pt-12">
            <h2 className="font-display text-[1.1rem] font-semibold tracking-tight mb-6">Related Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedGuides.map((g) => (
                <GuideCard key={g.slug} title={g.title} slug={g.slug} pillar={g.pillar} tldr={g.tldr[0]} date={g.date} />
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-brand-gray-100 mt-12 pt-12 text-center">
          <p className="text-[0.95rem] text-brand-gray-600 mb-4">Found this helpful? More guides every week.</p>
          <a href="#instagram" className="inline-block bg-accent hover:bg-accent-hover text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 no-underline">
            Follow on Instagram
          </a>
        </div>
      </div>
    </main>
  );
}
