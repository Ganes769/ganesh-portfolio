import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks, profile, socialLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-orange text-ink">
      <div className="px-6 py-12 md:px-[11.5vw] md:py-16">
        <p>{profile.role} · {profile.location}</p>
        <a href={`mailto:${profile.email}`} className="mt-4 block w-fit max-w-full break-all text-[clamp(24px,4.8vw,92px)] font-semibold leading-tight tracking-[-.04em] hover:underline">
          {profile.email}
        </a>
        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-8 border-t border-ink/30 pt-6">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">{navLinks.map(link => <Link key={link.href} href={link.href} className="hover:underline">{link.label}</Link>)}</nav>
          <div className="flex flex-wrap gap-4">{socialLinks.map(link => <a key={link.href} href={link.href} className="icon-link hover:underline">{link.label} <ArrowUpRight className="icon" /></a>)}</div>
        </div>
        <p className="mt-9 text-sm">© {profile.name}</p>
      </div>
    </footer>
  );
}
