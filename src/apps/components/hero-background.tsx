const PARTICLES = [
  { top: "15%", left: "8%",  size: "h-2 w-2",   delay: "0s",   duration: "18s" },
  { top: "28%", left: "82%", size: "h-1.5 w-1.5", delay: "2.5s", duration: "22s" },
  { top: "58%", left: "14%", size: "h-1.5 w-1.5", delay: "1.2s", duration: "20s" },
  { top: "70%", left: "72%", size: "h-2 w-2",   delay: "3.8s", duration: "25s" },
  { top: "42%", left: "90%", size: "h-1 w-1",   delay: "0.6s", duration: "19s" },
  { top: "80%", left: "38%", size: "h-1 w-1",   delay: "2s",   duration: "21s" },
  { top: "10%", left: "55%", size: "h-1.5 w-1.5", delay: "4s",   duration: "23s" },
  { top: "50%", left: "30%", size: "h-1 w-1",   delay: "1.8s", duration: "17s" },
];

export default function HeroBackground() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden
    >
      {/* Base animated gradient */}
      <div className="absolute inset-0 bg-hero-studio animate-hero-gradient-shift motion-reduce:animate-none" />

      {/* Soft colour orbs */}
      <div className="absolute -top-32 left-[6%]  h-80 w-80 rounded-full bg-[#b8c5d6]/50 blur-[80px] animate-hero-drift-1 motion-reduce:animate-none" />
      <div className="absolute top-1/3  -right-24  h-96 w-96 rounded-full bg-[#c2cedd]/45 blur-[90px] animate-hero-drift-2 motion-reduce:animate-none" />
      <div className="absolute -bottom-32 left-[30%] h-80 w-80 rounded-full bg-[#a6b8ca]/40 blur-[80px] animate-hero-drift-3 motion-reduce:animate-none" />
      <div className="absolute top-[6%]  left-[42%] h-64 w-64 rounded-full bg-[#d4dce6]/55 blur-[70px] animate-hero-drift-4 motion-reduce:animate-none" />

      {/* Central radial light (behind image) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_22%,rgba(255,255,255,0.7)_0%,transparent_65%)] animate-hero-shimmer motion-reduce:animate-none" />

      {/* Diagonal light sweep */}
      <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.18)_0%,transparent_50%,rgba(255,255,255,0.10)_100%)] animate-hero-sweep motion-reduce:animate-none" />

      {/* Subtle dot-grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.12)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.22] animate-hero-grid-drift motion-reduce:animate-none" />

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-black/25 ${p.size} animate-hero-particle motion-reduce:animate-none`}
          style={{ top: p.top, left: p.left, animationDelay: p.delay, animationDuration: p.duration }}
        />
      ))}
    </div>
  );
}
