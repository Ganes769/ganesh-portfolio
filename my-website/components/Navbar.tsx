"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { navLinks, socialLinks, profile } from "@/lib/data";
import styles from "./HeroNavigation.module.css";

export default function Navbar({ home = false }: { home?: boolean }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => menu.current?.close();

  const toggle = (
    <button
      type="button" className={styles.toggle} aria-label="Open navigation menu"
      aria-haspopup="dialog" aria-controls="site-menu" aria-expanded={open}
      onClick={() => { menu.current?.showModal(); setOpen(true); }}
    >
      <span aria-hidden="true" />
    </button>
  );

  return (
    <>
      <a href="#main-content" className={styles.skip}>Skip to content</a>
      {home ? (
        <nav className={styles.navigation} aria-label="Main navigation">
          <Link className={styles.contact} href="/contact">Reach out</Link>
          <div className={styles.brand}>
            {toggle}
            <Link className={styles.signature} href="/">© {profile.name}</Link>
          </div>
        </nav>
      ) : (
        <nav className={styles.bar} aria-label="Main navigation">
          <div className={styles.identity}>{toggle}<Link href="/">© {profile.name}</Link></div>
          <Link href="/contact">Reach out</Link>
        </nav>
      )}

      <dialog id="site-menu" ref={menu} className={styles.menu} aria-label="Site menu" onClose={() => setOpen(false)}>
        <div className={styles.menuInner}>
          <div className={styles.menuTop}>
            <div className={styles.identity}>
              <button type="button" className={styles.close} onClick={close} aria-label="Close navigation menu">
                <span aria-hidden="true">×</span>
              </button>
              <Link href="/" onClick={close}>© {profile.name}</Link>
            </div>
            <Link href="/contact" onClick={close}>Reach out</Link>
          </div>
          <div className={styles.menuBody}>
            <nav aria-label="Portfolio pages" className={styles.menuLinks}>
              {navLinks.map(link => <Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>)}
            </nav>
            <div className={styles.socialLinks}>
              {socialLinks.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
