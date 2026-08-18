type GridContainerProps = {
  GridData: {
    name: string;
    icon: JSX.Element;
  }[];
};

export default function GridContainer({ GridData }: GridContainerProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      {GridData.map((it, index) => (
        <div
          key={index}
          className="flex justify-between items-center gap-3 px-3 py-2 rounded-md border border-spidey-red/40 bg-spidey-navy/60 hover:border-spidey-gold hover:-translate-y-0.5 transition-all duration-200"
        >
          <p className="text-spidey-cream text-sm">{it.name}</p>
          <div className="spidey-icons shrink-0">{it.icon}</div>
        </div>
      ))}
    </div>
  );
}
