"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import styles from "./HeroNavigation.module.css";

export default function Navbar({ variant = "bar" }: { variant?: "bar" | "home" | "contact" }) {
  const menu = useRef<HTMLDialogElement>(null);
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const close = () => menu.current?.close();

  const toggle = (
    <button
      type="button" className={styles.toggle} aria-label="Open navigation menu"
      aria-haspopup="dialog" aria-controls={menuId} aria-expanded={open}
      onClick={() => { menu.current?.showModal(); setOpen(true); }}
    >
      <span aria-hidden="true" />
    </button>
  );

  return (
    <>
      <a href="#main-content" className={styles.skip}>Skip to content</a>
      {variant !== "bar" ? (
        <nav className={styles.navigation} data-variant={variant} aria-label="Main navigation">
          {variant === "contact" ? (
            <Link className={styles.contact} href="/" aria-label="Close and return home">Close</Link>
          ) : (
            <Link className={styles.contact} href="/contact">Reach out</Link>
          )}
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

      <dialog
        id={menuId}
        ref={menu}
        className={styles.menu}
        data-variant={variant}
        aria-label="Site menu"
        closedby="any"
        onClose={() => setOpen(false)}
      >
        <div className={styles.menuTop}>
          <Link href="/" onClick={close}>© {profile.name}</Link>
          <button type="button" className={styles.close} onClick={close} aria-label="Close navigation menu" />
        </div>
        <nav aria-label="Portfolio pages" className={styles.menuLinks}>
          {navLinks.map(link => <Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>)}
        </nav>
        <p className={styles.menuFooter}>
          {profile.role} <span aria-hidden="true">|</span> {profile.location}
        </p>
      </dialog>
    </>
  );
}
