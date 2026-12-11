"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, editorialEase } from "@/lib/gsap";

const links = [
  ["Home", "#home"], ["Equipment", "#equipment"], ["Packages", "#packages"], ["How it works", "#how-it-works"],
];

export default function Navbar() {
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".nav-brand", { y: -12, opacity: 0, duration: 0.8, ease: editorialEase });
    gsap.from(".nav-link, .nav-actions", { y: -10, opacity: 0, stagger: 0.1, duration: 0.7, delay: 0.1, ease: editorialEase });
  }, { scope: nav });

  return (
    <header className="site-nav" ref={nav}>
      <div className="nav-inner">
        <a className="nav-brand" href="#home" aria-label="GetLens home">getlens<span>.</span></a>
        <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {links.map(([label, href]) => <a className="nav-link" key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <a className="login-link" href="mailto:hello@getlens.example?subject=GetLens%20account">Log in</a>
          <a className="button button-dark nav-cta" href="#equipment">Get started</a>
        </div>
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
