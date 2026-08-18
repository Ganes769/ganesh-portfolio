import { getDayName } from "../../utils";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden flex flex-wrap justify-center gap-x-2 gap-y-1 text-center bg-spidey-ink text-spidey-cream border-t-2 border-spidey-red py-5 px-4 mt-auto w-full text-sm">
      <p className="font-display tracking-wide text-base">
        © {new Date().getFullYear()} Ganesh Gnawali · With great power comes great responsibility
      </p>
      <p className="text-spidey-cream/80">Have a good {getDayName(new Date().getDay())}!</p>
    </footer>
  );
}
