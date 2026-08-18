import {
  CornerCobweb,
  DewWebOverlay,
  HangingSilk,
  OrbWeb,
  ShotWebs,
} from "./realistic-webs";

const LONDON_NIGHT =
  "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=2400&q=80";

export default function HeroBackground() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden
    >
      <img
        src={LONDON_NIGHT}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_35%] scale-105 animate-hero-gradient-shift motion-reduce:animate-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-spidey-navy/35 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-spidey-ink via-transparent to-black/25" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_55%,rgba(225,29,46,0.22),transparent_62%)]" />

      <DewWebOverlay className="absolute -left-[22%] -top-[28%] w-[78%] max-w-none rotate-[-14deg]" />
      <DewWebOverlay className="absolute -right-[24%] -top-[10%] w-[70%] max-w-none rotate-[16deg] scale-x-[-1]" />
      <DewWebOverlay className="absolute left-[18%] bottom-[-18%] w-[55%] max-w-none rotate-[8deg] opacity-40" />
      <DewWebOverlay className="absolute right-[8%] bottom-[-8%] w-[48%] max-w-none -rotate-12 scale-y-[-1] opacity-35" />

      <OrbWeb className="absolute -top-28 -left-24 w-[560px] h-[560px] animate-web-pulse motion-reduce:animate-none" />
      <OrbWeb className="absolute top-[12%] right-[-8%] w-[420px] h-[420px] rotate-12 opacity-80" />
      <OrbWeb className="absolute -bottom-44 -right-28 w-[680px] h-[680px] rotate-6 opacity-70" />
      <OrbWeb className="absolute bottom-[-10%] left-[20%] w-[380px] h-[380px] -rotate-12 opacity-45" />

      <CornerCobweb className="absolute top-0 left-0 w-52 sm:w-80 opacity-90" />
      <CornerCobweb className="absolute top-0 right-0 w-44 sm:w-72 opacity-85 scale-x-[-1]" />
      <CornerCobweb className="absolute bottom-0 left-0 w-40 sm:w-64 opacity-70 scale-y-[-1]" />
      <CornerCobweb className="absolute bottom-0 right-0 w-48 sm:w-72 opacity-75 scale-[-1]" />

      <ShotWebs />
      <HangingSilk />
    </div>
  );
}
