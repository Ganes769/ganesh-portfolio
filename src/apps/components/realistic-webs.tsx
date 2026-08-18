import { useId } from "react";

const RADIALS = 24;
const RINGS = 18;

function polar(cx: number, cy: number, r: number, angle: number) {
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const;
}

export function OrbWeb({
  className = "",
  opacity = 0.75,
}: {
  className?: string;
  opacity?: number;
}) {
  const glowId = useId().replace(/:/g, "");
  const cx = 200;
  const cy = 200;
  const maxR = 188;
  const radialPaths = Array.from({ length: RADIALS }, (_, i) => {
    const jitter = ((i * 17) % 7) * 0.012;
    const a = (i / RADIALS) * Math.PI * 2 + jitter;
    const [x, y] = polar(cx, cy, maxR, a);
    return `M ${cx} ${cy} L ${x.toFixed(1)} ${y.toFixed(1)}`;
  });

  const ringPaths = Array.from({ length: RINGS }, (_, ring) => {
    const r = 14 + (ring / (RINGS - 1)) * (maxR - 16);
    const pts = Array.from({ length: RADIALS + 1 }, (_, i) => {
      const wobble = Math.sin(i * 1.7 + ring * 0.8) * (2.2 + ring * 0.15);
      const a = (i / RADIALS) * Math.PI * 2;
      return polar(cx, cy, r + wobble, a);
    });
    return pts
      .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(" ");
  });

  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" aria-hidden>
      <defs>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.55" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g
        filter={`url(#${glowId})`}
        stroke="rgba(255,245,230,0.88)"
        strokeLinecap="round"
        opacity={opacity}
      >
        {radialPaths.map((d, i) => (
          <path key={`r-${i}`} d={d} strokeWidth={i % 3 === 0 ? 1.25 : 0.75} />
        ))}
        {ringPaths.map((d, i) => (
          <path
            key={`n-${i}`}
            d={d}
            strokeWidth={i < 3 ? 0.55 : 0.9}
            opacity={0.5 + (i / RINGS) * 0.45}
          />
        ))}
      </g>
    </svg>
  );
}

export function CornerCobweb({ className = "" }: { className?: string }) {
  const silkId = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 220 220" fill="none" aria-hidden>
      <defs>
        <filter id={silkId}>
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>
      <g
        stroke="rgba(255,245,230,0.82)"
        strokeLinecap="round"
        filter={`url(#${silkId})`}
      >
        <path d="M2 2 L210 8 M2 2 L8 210 M2 2 L170 70 M2 2 L70 170 M2 2 L130 130 M2 2 L200 40 M2 2 L40 200" strokeWidth="1.15" />
        <path d="M18 6 C 40 28, 72 40, 96 22" strokeWidth="0.9" />
        <path d="M12 28 C 38 48, 58 78, 36 108" strokeWidth="0.9" />
        <path d="M8 58 C 36 72, 62 108, 44 148" strokeWidth="0.85" />
        <path d="M6 92 C 40 108, 70 148, 52 186" strokeWidth="0.8" />
        <path d="M28 14 C 62 42, 108 58, 148 36" strokeWidth="0.75" />
        <path d="M48 10 C 82 48, 128 78, 168 58" strokeWidth="0.7" opacity="0.8" />
        <path d="M10 48 C 52 82, 98 122, 78 168" strokeWidth="0.7" opacity="0.8" />
        <path d="M22 8 C 70 36, 120 52, 178 28" strokeWidth="0.6" opacity="0.65" />
        <path d="M8 22 C 44 64, 88 110, 62 176" strokeWidth="0.6" opacity="0.65" />
      </g>
    </svg>
  );
}

export function HangingSilk() {
  const threads = [
    { left: "4%", height: "42%", delay: "0s", dur: "5.5s" },
    { left: "11%", height: "58%", delay: "0.4s", dur: "6.2s" },
    { left: "18%", height: "36%", delay: "0.8s", dur: "5.1s" },
    { left: "27%", height: "48%", delay: "0.2s", dur: "6.8s" },
    { left: "62%", height: "40%", delay: "0.6s", dur: "5.4s" },
    { left: "71%", height: "55%", delay: "0.3s", dur: "5.8s" },
    { left: "79%", height: "67%", delay: "1.1s", dur: "7s" },
    { left: "86%", height: "44%", delay: "0.5s", dur: "6.4s" },
    { left: "93%", height: "32%", delay: "0.9s", dur: "4.8s" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {threads.map((t, i) => (
        <span
          key={i}
          className="absolute top-0 w-px origin-top bg-gradient-to-b from-white/80 via-white/30 to-transparent animate-web-swing motion-reduce:animate-none"
          style={{
            left: t.left,
            height: t.height,
            animationDelay: t.delay,
            animationDuration: t.dur,
          }}
        />
      ))}
    </div>
  );
}

export function ShotWebs() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1200 800"
      preserveAspectRatio="none"
      aria-hidden
    >
      <g fill="none" stroke="rgba(255,245,230,0.55)" strokeLinecap="round">
        <path d="M1180 20 C 900 80, 760 180, 640 320" strokeWidth="1.6" />
        <path d="M1160 0 C 820 120, 700 260, 580 410" strokeWidth="1.1" opacity="0.7" />
        <path d="M40 0 C 180 140, 260 220, 340 360" strokeWidth="1.4" />
        <path d="M200 0 C 280 90, 310 200, 360 340" strokeWidth="0.9" opacity="0.6" />
        <path d="M900 0 C 860 160, 820 280, 790 420" strokeWidth="1.2" />
        <path d="M0 220 C 160 180, 300 240, 420 200" strokeWidth="1" opacity="0.5" />
        <path d="M1200 260 C 1040 200, 880 280, 760 240" strokeWidth="1" opacity="0.5" />
        <path d="M600 0 C 590 120, 610 240, 600 380" strokeWidth="0.8" opacity="0.45" />
      </g>
    </svg>
  );
}

const DEW_WEB =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Spider_web_with_fog_droplets_2.jpg/1280px-Spider_web_with_fog_droplets_2.jpg";

export function DewWebOverlay({ className = "" }: { className?: string }) {
  return (
    <img
      src={DEW_WEB}
      alt=""
      className={`pointer-events-none select-none mix-blend-screen opacity-55 ${className}`}
    />
  );
}
