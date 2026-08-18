const SPIDER_MAN_PNG =
  "https://images.unsplash.com/photo-1671959161070-49b328aaf2a2?auto=format&fit=crop&w=1600&q=85&fm=png";

export default function SpiderManHero() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] lg:max-w-none">
      <div className="absolute inset-x-10 top-16 h-3/5 rounded-full bg-spidey-red/20 blur-[80px] animate-web-pulse motion-reduce:animate-none" />
      <img
        src={SPIDER_MAN_PNG}
        alt="Spider-Man blended over London"
        className="relative z-10 w-full h-[min(82vh,760px)] object-contain object-bottom mix-blend-lighten drop-shadow-[0_20px_40px_rgba(225,29,46,0.28)] animate-spider-bob motion-reduce:animate-none"
      />
    </div>
  );
}
