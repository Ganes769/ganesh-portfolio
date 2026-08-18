type ComicHeadingProps = {
  kicker: string;
  title: string;
  subtitle?: string;
};

export default function ComicHeading({
  kicker,
  title,
  subtitle,
}: ComicHeadingProps) {
  return (
    <div className="mb-8">
      <p className="font-display tracking-widest text-spidey-red text-lg sm:text-xl mb-1">
        {kicker}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl text-spidey-cream drop-shadow-[3px_3px_0_#9b0d1a]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-spidey-cream/80 max-w-2xl text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
