import { BrainCircuit, Database, MonitorSmartphone } from "lucide-react";
import { services } from "@/lib/data";
import RevealOnView from "./RevealOnView";
import TagList from "./TagList";
import styles from "./Services.module.css";

const icons = [MonitorSmartphone, Database, BrainCircuit];

export default function WhatIDoSection() {
  return (
    <section className="home-section bg-cream border-t border-dark/10" aria-labelledby="services-heading">
      <h2 id="services-heading" className={styles.heading}>
        <RevealOnView>
          I build the interfaces people use{" "}
          <span className="text-muted">and the APIs and AI tools that power them.</span>
        </RevealOnView>
      </h2>

      {services.map(({ title, description, tags }, index) => {
        const Icon = icons[index];
        return (
        <article key={title} className={styles.row}>
          <div className={styles.copy}>
            <h3><RevealOnView>{title}</RevealOnView></h3>
            <p><RevealOnView>{description}</RevealOnView></p>
          </div>
          <TagList items={tags} label={`${title} technologies`} className={styles.tags} />
          <Icon className={styles.symbol} strokeWidth={1.5} />
        </article>
        );
      })}
    </section>
  );
}
