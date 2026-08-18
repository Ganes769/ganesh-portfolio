type TimeLineProps = {
  company: {
    name: string;
    duration: string;
    role: string;
  };
  contribute: string[];
};

export default function TimeLine({ company, contribute }: TimeLineProps) {
  return (
    <div className="flex gap-4 py-5 border-b border-spidey-red/30 last:border-0 last:pb-0 first:pt-0">
      <div className="flex flex-col items-center shrink-0">
        <div className="w-3.5 h-3.5 rounded-full bg-spidey-red border-2 border-spidey-gold shrink-0 mt-1.5 shadow-[0_0_10px_rgba(225,29,46,0.8)]" />
        <div className="w-px flex-1 min-h-[20px] bg-gradient-to-b from-spidey-red to-spidey-blue/40 mt-1" aria-hidden />
      </div>
      <div className="grow min-w-0 pb-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <span className="font-bold text-spidey-cream">{company.name}</span>
          <span className="text-xs text-spidey-gold whitespace-nowrap">
            {company.duration}
          </span>
        </div>
        <p className="text-xs font-medium text-spidey-red uppercase tracking-wide mb-2">
          {company.role}
        </p>
        <ul className="list-disc list-inside space-y-1 text-sm text-spidey-cream/85">
          {contribute.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
