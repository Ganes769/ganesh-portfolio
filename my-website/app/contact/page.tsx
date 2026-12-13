import Image from "next/image";
import { ArrowUpRight, Download, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import { heroPortrait, profile, socialLinks } from "@/lib/data";
import styles from "./Contact.module.css";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <Navbar variant="contact" />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <nav className={styles.socials} aria-label="Social profiles">
          {socialLinks.map(link => <a key={link.href} href={link.href} className="icon-link">{link.label} <ArrowUpRight className="icon" /></a>)}
        </nav>

        <div className={styles.details}>
          <h1>
            <span className="sr-only">Reach out to {profile.name} at </span>
            <a className={styles.email} href={`mailto:${profile.email}`}>{profile.email}</a>
          </h1>
          <div className={styles.intro}>
            <p>
              I’m looking for junior and graduate software engineering opportunities
              across the UK. I have the right to work here and am open to remote,
              hybrid, and on-site teams.
            </p>
            <div className={styles.links}>
              <a href={profile.phoneHref} className="icon-link"><Phone className="icon" /> {profile.phone}</a>
              <a href={profile.cv} download className="icon-link"><Download className="icon" /> Download CV</a>
            </div>
          </div>
        </div>

        <div className={styles.art}>
          <Image
            {...heroPortrait}
            className={styles.portrait}
            alt=""
            sizes="(max-width: 760px) 96vw, 58vw"
            preload
          />
        </div>
      </main>
    </>
  );
}
