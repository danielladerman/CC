import type { Metadata } from "next";
import StatsRibbon from "@/components/StatsRibbon";

export const metadata: Metadata = {
  title: "Services — 02ai",
  description: "AI implementation for businesses. Audit, build, and scale AI systems that deliver measurable ROI.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="pt-[140px] pb-20 px-8 text-center">
        <div className="max-w-[720px] mx-auto">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">Services</p>
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight leading-tight mb-4">
            Work with 02ai<span className="text-accent">.</span>
          </h1>
          <p className="text-[1rem] text-brand-gray-600 leading-relaxed mb-8 max-w-[480px] mx-auto">
            I help businesses implement AI that actually works. No strategy decks. No buzzwords. Just working systems that save time and make money.
          </p>
          <a href="#book" className="inline-block bg-accent hover:bg-accent-hover text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-[1.03] no-underline">
            Book a call &rarr;
          </a>
        </div>
      </section>

      {/* Stats */}
      <StatsRibbon />

      {/* The Problem */}
      <section className="py-[140px] px-8 bg-brand-black text-brand-off-white">
        <div className="max-w-[720px] mx-auto text-center mb-20">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent-light mb-5">The Problem</p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
            Most businesses know AI matters.<br />
            <span className="text-white/30">Few know how to make it work.</span>
          </h2>
        </div>
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { num: "01", title: "No Internal Expertise", desc: "49% of business leaders say lack of AI skills is their biggest barrier. Hiring an AI team is expensive and slow.", pct: 49, label: "49% lack skills" },
            { num: "02", title: "Pilot Graveyard", desc: "You tried ChatGPT, maybe a chatbot. Cool demo, zero impact on revenue. Sound familiar?", pct: 80, label: "80% see no revenue impact" },
            { num: "03", title: "Integration Nightmare", desc: "72% of AI adopters struggle to fit AI into existing workflows. Tools don't talk to each other.", pct: 72, label: "72% struggle to integrate" },
            { num: "04", title: "ROI Is a Mystery", desc: "Only 20% of organizations report actual revenue growth from AI. The other 80% spend without measuring.", pct: 20, label: "Only 20% see revenue growth" },
          ].map((card) => (
            <article key={card.num} className="glass-card">
              <span className="font-display text-[0.72rem] font-semibold text-accent-light tracking-wide block mb-4">{card.num}</span>
              <h3 className="font-display text-[1.15rem] font-semibold tracking-tight text-brand-off-white mb-2.5">{card.title}</h3>
              <p className="text-[0.88rem] text-white/50 leading-relaxed mb-6">{card.desc}</p>
              <div className="flex flex-col gap-2">
                <div className="h-[3px] bg-white/[0.06] rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-light transition-all duration-[1.2s]" style={{ width: `${card.pct}%` }} />
                </div>
                <span className="font-display text-[0.72rem] font-semibold text-accent-light tracking-wide">{card.label}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* What I Do */}
      <section className="py-[140px] px-8">
        <div className="max-w-[720px] mx-auto text-center mb-20">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">What I Do</p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
            Three services.<br />One goal: <span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">measurable ROI.</span>
          </h2>
        </div>
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              phase: "Phase 1", label: "Discover", title: "AI Readiness Audit", featured: false,
              desc: "I analyze your operations, tech stack, and workflows to find the highest-ROI AI opportunities specific to your business.",
              items: ["Full workflow & tech stack assessment", "Top 3 AI opportunities ranked by ROI", "Actionable roadmap with projected savings", "Competitive AI landscape briefing"],
              bottom: "A clear plan with numbers, not buzzwords",
            },
            {
              phase: "Phase 2", label: "Build", title: "AI Implementation Sprint", featured: true,
              desc: "I build and deploy AI solutions in focused 2\u20134 week sprints. Real tools, real integration, real results.",
              items: ["Automated customer support & triage", "AI-powered lead scoring & outreach", "Document processing & data extraction", "Reporting and analytics automation"],
              bottom: "Working AI in production with KPI tracking",
            },
            {
              phase: "Phase 3", label: "Scale", title: "Ongoing AI Optimization", featured: false,
              desc: "Monthly partnership to continuously improve and expand AI across your business. I grow with you.",
              items: ["Performance monitoring & A/B testing", "New use case identification & deployment", "Team training and upskilling", "Quarterly ROI reviews"],
              bottom: "Compounding AI advantage, month over month",
            },
          ].map((svc) => (
            <article key={svc.phase} className={`relative bg-brand-white border rounded-[20px] p-9 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${svc.featured ? "border-accent shadow-[0_0_0_1px_#2563eb]" : "border-brand-gray-100 hover:border-brand-gray-200"}`}>
              {svc.featured && (
                <span className="absolute -top-[11px] left-1/2 -translate-x-1/2 bg-accent text-white font-display text-[0.65rem] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full whitespace-nowrap">Most popular</span>
              )}
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wider text-brand-gray-400">{svc.phase}</span>
                <span className="font-display text-[0.72rem] font-bold uppercase tracking-wide text-accent">{svc.label}</span>
              </div>
              <h3 className="font-display text-[1.2rem] font-bold tracking-tight mb-2.5">{svc.title}</h3>
              <p className="text-[0.86rem] text-brand-gray-600 leading-relaxed mb-6">{svc.desc}</p>
              <ul className="flex-grow mb-6 space-y-0">
                {svc.items.map((item) => (
                  <li key={item} className="text-[0.84rem] text-brand-gray-600 py-2.5 pl-[18px] relative border-b border-brand-gray-50 last:border-0 before:content-[''] before:absolute before:left-0 before:top-[16px] before:w-[5px] before:h-[5px] before:rounded-full before:bg-accent before:opacity-50">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-5 border-t border-brand-gray-100 font-display text-[0.76rem] font-semibold text-accent tracking-tight">{svc.bottom}</div>
            </article>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-[140px] px-8 bg-brand-black text-brand-off-white">
        <div className="max-w-[720px] mx-auto text-center mb-20">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent-light mb-5">How It Works</p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
            From first call to<br /><span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">measurable results.</span>
          </h2>
        </div>
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { num: "01", title: "Discovery Call", desc: "30-minute conversation to understand your business, pain points, and goals. I'll tell you honestly if AI is the right move.", time: "30 minutes" },
            { num: "02", title: "AI Readiness Audit", desc: "I dig into your workflows, data, and tech. You get a prioritized roadmap with projected ROI for each opportunity.", time: "3\u20135 days" },
            { num: "03", title: "Implementation Sprint", desc: "I pick the highest-impact opportunity and build it. Working AI in production with clear KPIs defined upfront.", time: "2\u20134 weeks" },
            { num: "04", title: "Measure & Scale", desc: "Track real results. If it works (it will), we tackle the next opportunity. Your team learns to own the solution.", time: "Ongoing" },
          ].map((step) => (
            <div key={step.num} className="text-center group">
              <div className="w-11 h-11 rounded-full border-2 border-white/[0.12] flex items-center justify-center mx-auto mb-6 bg-brand-black transition-all duration-300 group-hover:border-accent group-hover:shadow-[0_0_20px_rgba(37,99,235,0.12)]">
                <span className="font-display text-[0.75rem] font-bold text-white/40 group-hover:text-accent-light transition-colors duration-300">{step.num}</span>
              </div>
              <h3 className="font-display text-[1rem] font-semibold tracking-tight text-brand-off-white mb-2.5">{step.title}</h3>
              <p className="text-[0.84rem] text-white/40 leading-relaxed mb-4">{step.desc}</p>
              <span className="font-display text-[0.68rem] font-semibold uppercase tracking-wider text-accent-light px-3 py-1 bg-[rgba(37,99,235,0.12)] rounded-full">{step.time}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Fit Check */}
      <section className="py-[140px] px-8 bg-brand-gray-50">
        <div className="max-w-[720px] mx-auto text-center mb-20">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent mb-5">Fit Check</p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight tracking-tight">
            Is this right<br /><span className="bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">for you?</span>
          </h2>
        </div>
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-[20px] p-10">
            <h3 className="font-display text-[1.1rem] font-bold tracking-tight text-[#15803d] flex items-center gap-2.5 mb-6">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#22c55e]"><path d="M20 6 9 17l-5-5"/></svg>
              Great fit
            </h3>
            <ul className="space-y-0">
              {["$500K\u2013$50M in annual revenue", "5\u2013100 employees", "Repetitive manual processes eating your margins", "Growing but struggling to scale without more headcount", "Leadership that wants results, not just experiments"].map((item) => (
                <li key={item} className="text-[0.88rem] text-brand-gray-600 py-2.5 pl-[22px] relative leading-snug before:content-['+'] before:absolute before:left-1 before:top-2.5 before:text-[#22c55e] before:font-bold">{item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-[#fef2f2] border border-[#fecaca] rounded-[20px] p-10">
            <h3 className="font-display text-[1.1rem] font-bold tracking-tight text-[#b91c1c] flex items-center gap-2.5 mb-6">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#ef4444]"><path d="M18 6 6 18M6 6l12 12"/></svg>
              Not a fit
            </h3>
            <ul className="space-y-0">
              {["Pre-revenue startups (focus on product-market fit first)", "Enterprises with 500+ employees", "Looking for a chatbot and nothing else", "Not willing to measure and track ROI", "Want AI for the buzzword, not the business impact"].map((item) => (
                <li key={item} className="text-[0.88rem] text-brand-gray-600 py-2.5 pl-[22px] relative leading-snug before:content-['\u2013'] before:absolute before:left-1 before:top-2.5 before:text-[#ef4444] before:font-bold">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Book a Call */}
      <section id="book" className="py-[140px] px-8 bg-brand-black text-brand-off-white">
        <div className="max-w-[720px] mx-auto text-center">
          <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent-light mb-5">Get Started</p>
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.4rem)] font-bold leading-tight tracking-tight text-brand-off-white mb-4">
            Get your free<br />AI Readiness Audit.
          </h2>
          <p className="text-[0.95rem] text-white/50 leading-relaxed mb-8 max-w-[460px] mx-auto">
            30-minute call. I identify your top 3 AI opportunities and give you a projected ROI — whether you work with me or not.
          </p>
          <div className="flex flex-col items-center gap-4 mb-8">
            {["No spam", "No hard sell", "Honest assessment"].map((promise) => (
              <span key={promise} className="flex items-center gap-2 text-[0.85rem] text-white/50 font-medium">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-accent-light"><path d="M20 6 9 17l-5-5"/></svg>
                {promise}
              </span>
            ))}
          </div>
          <a href="#calendly-placeholder" className="inline-block bg-[#3388ff] hover:bg-[#4499ff] text-white text-[0.88rem] font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_4px_24px_rgba(51,136,255,0.35)] no-underline">
            Book your free call &rarr;
          </a>
        </div>
      </section>
    </main>
  );
}
