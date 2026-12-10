import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile, socialLinks } from "@/lib/data";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="portfolio-page">
        <p className="mb-4 text-muted">{profile.name} · {profile.location}</p>
        <h1 className="portfolio-title">Get in touch</h1>
        <p className="mt-6 max-w-[50ch] text-xl leading-relaxed">I’m looking for junior and graduate software engineering opportunities across the UK. I have the right to work here and am open to remote, hybrid, and on-site teams.</p>
        <div className="mt-10 flex flex-col items-start gap-3">
          <a className="portfolio-link break-all text-[clamp(20px,3vw,48px)]" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="portfolio-link" href={profile.phoneHref}>{profile.phone}</a>
        </div>
        <div className="mt-10 flex flex-wrap gap-6">
          {socialLinks.map(link => <a key={link.href} className="portfolio-link" href={link.href}>{link.label} ↗</a>)}
          <a className="portfolio-link" href={profile.cv} download>Download CV (PDF) ↓</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
