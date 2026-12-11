import Image from "next/image";
import Link from "next/link";
import { heroPortrait } from "@/lib/data";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} data-section="hero" aria-labelledby="hero-title">
      <p className={styles.role}>
        Software Engineer <span aria-hidden="true">|</span> London, UK
      </p>

      <h1 id="hero-title" className={styles.title}>
        Ganesh Gnawali
        <span>Software engineer.</span>
      </h1>

      <div aria-hidden="true" className={styles.wordmark}>ganesh</div>
      <Image
        className={styles.portrait}
        {...heroPortrait}
        sizes="(max-width: 700px) 92vw, 59vw"
        alt="A man in a red beanie and sweater working on a laptop"
        preload
      />

      <div className={styles.intro}>
        <p>
          I build web and mobile apps, APIs, and AI tools. My recent work connects
          developers to their code and AI agents to the products they use.
        </p>
        <Link href="#work">See my work</Link>
      </div>
    </section>
  );
}
