import HeroSphere from "@/components/HeroSphere";

export default function Home() {
  return (
    <main>
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-8 py-[140px] pb-20 overflow-hidden bg-[#060a18]">
        <HeroSphere />
        <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-b from-transparent to-brand-white z-[3] pointer-events-none" />
        <div className="relative z-[2] max-w-[800px]">
          <p className="font-display text-[0.82rem] font-medium text-[#88ccff] tracking-wide mb-8">
            Practical AI literacy for everyone
          </p>
          <h1 className="font-display leading-none mb-8 flex flex-col items-center gap-1">
            <span className="text-[clamp(2.8rem,7vw,5.5rem)] font-extralight text-white/30 tracking-tight">
              Learn AI.
            </span>
            <span className="text-[clamp(1rem,2vw,1.3rem)] font-normal text-white/45 tracking-[0.2em] uppercase my-2">
              Build
            </span>
            <span className="text-[clamp(4rem,10vw,8rem)] font-extrabold tracking-tighter bg-gradient-to-br from-white via-[#3388ff] to-[#88ccff] bg-clip-text text-transparent">
              leverage.
            </span>
          </h1>
          <p className="text-[clamp(0.95rem,1.5vw,1.12rem)] text-white/55 leading-[1.75] max-w-[520px] mx-auto mb-10">
            You won&rsquo;t be replaced by AI. You&rsquo;ll be replaced by someone who uses it.
          </p>
        </div>
      </section>
    </main>
  );
}
