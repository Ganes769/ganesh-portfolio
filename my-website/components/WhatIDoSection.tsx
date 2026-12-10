import { services } from "@/lib/data";
import TypeOnView from "./TypeOnView";
import TagList from "./TagList";
import styles from "./Services.module.css";

const iconPaths = [
  "M15 2 3 14h8l-2 8 12-13h-8z",
  "M1 12s4-6 11-6 11 6 11 6-4 6-11 6S1 12 1 12z M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0z",
  "m9 5-7 7 7 7 M15 5l7 7-7 7",
];

export default function WhatIDoSection() {
  return (
    <section className="home-section bg-cream border-t border-dark/10" aria-labelledby="services-heading">
      <h2 id="services-heading" className={styles.heading}>
        <TypeOnView text="I build the interfaces people use" />{" "}
        <span className="text-muted">
          <TypeOnView delay={0.7} text="and the APIs and AI tools that power them." />
        </span>
      </h2>

      {services.map(({ title, description, tags }, index) => (
        <article key={title} className={styles.row}>
          <div className={styles.copy}>
            <h3><TypeOnView text={title} /></h3>
            <p><TypeOnView text={description} delay={0.12} /></p>
          </div>
          <TagList items={tags} label={`${title} technologies`} className={styles.tags} />
          <svg className={styles.symbol} viewBox="0 0 24 24" aria-hidden="true" fill="none"
            stroke="currentColor" strokeWidth="1.6" strokeDasharray="1.6 .65" strokeLinejoin="round">
            <path d={iconPaths[index]} />
          </svg>
        </article>
      ))}
    </section>
  );
}
