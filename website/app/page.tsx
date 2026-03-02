import Link from "next/link";
import HeroSphere from "@/components/HeroSphere";
import GuideCard from "@/components/GuideCard";
import { getLatestGuides } from "@/lib/guides";

const pillars = [
  { id: "start-here", label: "Start Here", description: "Beginner setup + your first win" },
  { id: "ai-that-works", label: "AI That Works", description: "Workflows, delegation, task automation" },
  { id: "prompts", label: "Prompts", description: "Templates that actually work" },
  { id: "safety", label: "Safety", description: "Permissions, secrets, reliability" },
  { id: "real-examples", label: "Real Examples", description: "Work, business, build, life admin" },
];

export default async function Home() {
  const latestGuides = await getLatestGuides(3);

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-8 py-[140px] pb-20 overflow-hidden bg-[#060a18]">
        <HeroSphere />
        <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-b from-transparent to-brand-white z-[3] pointer-events-none" />
        <div className="relative z-[2] max-w-[800px]">
          <p className="font-display text-[0.82rem] font-medium text-[#88ccff] tracking-wide mb-8">
            Practical AI literacy for everyone
          </p>
          <h1 className="font-display leading-none mb-8 flex flex-col items-center gap-1">
            <span className="text-[clamp(2.8rem,7vw,5.5rem)] font-extralight text-white/30 tracking-tight">Learn AI.</span>
            <span className="text-[clamp(1rem,2vw,1.3rem)] font-normal text-white/45 tracking-[0.2em] uppercase my-2">Build</span>
            <span className="text-[clamp(4rem,10vw,8rem)] font-extrabold tracking-tighter bg-gradient-to-br from-white via-[#3388ff] to-[#88ccff] bg-clip-text text-transparent">leverage.</span>
          </h1>
          <p className="text-[clamp(0.95rem,1.5vw,1.12rem)] text-white/55 leading-[1.75] max-w-[520px] mx-auto mb-10">
            You won&rsquo;t be replaced by AI. You&rsquo;ll be replaced by someone who uses it. Don&rsquo;t get left behind.
          </p>
          <div className="flex gap-4 justify-center items-center flex-wrap">
            <a href="#instagram" className="bg-[#3388ff] hover:bg-[#4499ff] text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_4px_24px_rgba(51,136,255,0.35)] no-underline">
              Follow on Instagram
            </a>
            <Link href="/guides" className="text-white/70 hover:text-white text-[0.88rem] font-semibold px-2 py-3.5 transition-all duration-300 no-underline">
              Read the Guides &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Strip */}
      <section className="py-20 border-b border-brand-gray-100 text-center px-8">
        <div className="max-w-[720px] mx-auto">
          <p className="font-display text-[clamp(1.2rem,2.5vw,1.6rem)] font-semibold text-brand-gray-800 tracking-tight leading-snug">
            Practical AI literacy for everyone.
            <span className="text-brand-gray-400"> Not hype. Not fear. Just leverage.</span>
          </p>
        </div>
      </section>

      {/* Latest Guides */}
      <section className="py-[140px] px-8">
        <div className="max-w-[1120px] mx-auto">
          <div className="text-center mb-20">
            <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">Latest Guides</p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
              Start learning<br />
              <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">right now.</span>
            </h2>
          </div>
          {latestGuides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {latestGuides.map((guide) => (
                <GuideCard key={guide.slug} title={guide.title} slug={guide.slug} pillar={guide.pillar} tldr={guide.tldr[0]} date={guide.date} />
              ))}
            </div>
          ) : (
            <p className="text-center text-brand-gray-400 text-[0.9rem]">Guides coming soon. Follow along for updates.</p>
          )}
          {latestGuides.length > 0 && (
            <div className="text-center mt-10">
              <Link href="/guides" className="text-accent hover:text-accent-hover text-[0.88rem] font-semibold no-underline transition-colors duration-200">
                View all guides &rarr;
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Content Pillars */}
      <section className="py-[140px] px-8 bg-brand-gray-50">
        <div className="max-w-[1120px] mx-auto">
          <div className="text-center mb-20">
            <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">What You&rsquo;ll Learn</p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
              Five paths to<br />
              <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">AI competence.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pillars.map((p) => (
              <Link key={p.id} href={`/guides?pillar=${p.id}`} className="border border-brand-gray-100 bg-brand-white rounded-[20px] p-8 no-underline transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-lg">
                <h3 className="font-display text-[1rem] font-semibold tracking-tight text-brand-gray-800 mb-2">{p.label}</h3>
                <p className="text-[0.84rem] text-brand-gray-600 leading-relaxed">{p.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Work With Me */}
      <section className="py-[100px] px-8">
        <div className="max-w-[720px] mx-auto text-center">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">Work With Me</p>
          <h2 className="font-display text-[clamp(1.4rem,2.5vw,2rem)] font-bold leading-tight tracking-tight mb-4">
            Need help implementing AI in your business?
          </h2>
          <p className="text-[0.95rem] text-brand-gray-600 leading-relaxed mb-8">
            I work with a handful of companies at a time to audit, build, and scale AI systems that actually deliver ROI.
          </p>
          <Link href="/services" className="inline-block bg-accent hover:bg-accent-hover text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-lg no-underline">
            Book a call &rarr;
          </Link>
        </div>
      </section>

      {/* Follow CTA */}
      <section className="py-[100px] px-8 bg-[#060a18] text-center">
        <div className="max-w-[720px] mx-auto">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight tracking-tight text-brand-off-white mb-4">
            New guides every week.<br />
            <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">Follow along.</span>
          </h2>
          <p className="text-[0.95rem] text-white/50 leading-relaxed mb-8">Practical AI tips, tutorials, and real examples. No fluff.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#instagram" className="bg-[#3388ff] hover:bg-[#4499ff] text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 no-underline">Instagram</a>
            <a href="#tiktok" className="border border-white/20 hover:border-white/40 text-white/70 hover:text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 no-underline">TikTok</a>
            <a href="#youtube" className="border border-white/20 hover:border-white/40 text-white/70 hover:text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 no-underline">YouTube</a>
          </div>
        </div>
      </section>
    </main>
  );
}
