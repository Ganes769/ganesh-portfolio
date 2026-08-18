import { CornerCobweb, OrbWeb } from "./realistic-webs";

export default function WebCorners() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <CornerCobweb className="absolute top-0 left-0 w-32 sm:w-52 opacity-80" />
      <CornerCobweb className="absolute top-0 right-0 w-28 sm:w-48 opacity-75 scale-x-[-1]" />
      <CornerCobweb className="absolute bottom-0 left-0 w-28 sm:w-44 opacity-60 scale-y-[-1]" />
      <CornerCobweb className="absolute bottom-0 right-0 w-32 sm:w-52 opacity-70 scale-[-1]" />
      <OrbWeb className="absolute -top-16 -right-10 w-48 h-48 sm:w-64 sm:h-64 opacity-50" />
      <OrbWeb className="absolute -bottom-20 -left-12 w-56 h-56 sm:w-72 sm:h-72 opacity-40" />
    </div>
  );
}
