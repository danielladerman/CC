"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  target: number;
  unit: string;
  label: string;
  source: string;
  sourceUrl: string;
}

const stats: Stat[] = [
  {
    target: 87,
    unit: "%",
    label: "of SMBs report increased productivity with AI",
    source: "Service Direct AI Report",
    sourceUrl: "https://servicedirect.com/resources/small-business-ai-report/",
  },
  {
    target: 30,
    unit: "%",
    label: "higher campaign ROI with AI-driven marketing",
    source: "MassMetric B2B Report",
    sourceUrl: "https://www.massmetric.com/blog/ai-powered-b2b-demand-generation-strategy-for-2026",
  },
  {
    target: 40,
    unit: "%+",
    label: "productivity gains from AI-powered sales",
    source: "Deloitte State of AI 2026",
    sourceUrl: "https://www.deloitte.com/content/dam/assets-zone3/us/en/docs/services/consulting/2026/state-of-ai-2026.pdf",
  },
];

function StatItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const duration = 1800;
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const v = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(v * stat.target));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [visible, stat.target]);

  return (
    <div ref={ref} className="text-center">
      <span className="font-display text-[clamp(2.4rem,4vw,3.4rem)] font-extrabold tracking-tight text-brand-gray-800 leading-none">
        {value}
      </span>
      <span className="font-display text-[clamp(1.2rem,2vw,1.6rem)] font-semibold text-accent">
        {stat.unit}
      </span>
      <span className="block mt-2 text-[0.78rem] text-brand-gray-400 leading-snug max-w-[220px] mx-auto">
        {stat.label}
      </span>
      <a
        href={stat.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block mt-1.5 font-display text-[0.62rem] font-medium text-brand-gray-200 tracking-wide no-underline hover:text-accent transition-colors duration-200"
      >
        {stat.source}
      </a>
    </div>
  );
}

export default function StatsRibbon() {
  return (
    <section className="py-16 border-y border-brand-gray-100">
      <div className="max-w-[1120px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <StatItem key={stat.source} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
