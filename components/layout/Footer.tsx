"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, editorialEase } from "@/lib/gsap";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(".footer-column", {
      y: 18,
      opacity: 0,
      stagger: 0.18,
      duration: 1.05,
      ease: editorialEase,
      scrollTrigger: {
        trigger: ref.current,
        start: "top 90%",
        toggleActions: "restart none restart none",
      },
    });
  }, { scope: ref });
  return (
    <footer className="site-footer" id="contact" ref={ref}>
      <div className="footer-main">
        <div className="footer-column footer-brand-column">
          <a className="footer-logo" href="#home">getlens<span>.</span></a>
          <p>Good gear for the ideas<br />you can&apos;t stop thinking about.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <a href="#equipment">Equipment</a><a href="#packages">Packages</a><a href="#how-it-works">How it works</a>
        </div>
        <div className="footer-column">
          <h2>Browse by type</h2>
          <a href="#categories">Cameras &amp; lenses</a><a href="#categories">Tripods</a><a href="#categories">Accessories</a>
        </div>
        <div className="footer-column">
          <h2>Say hello</h2>
          <a href="mailto:hello@getlens.example">hello@getlens.example</a><span>Bangkok, Thailand</span>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 GetLens</span><span>Camera Equipment Borrowing System</span><a href="#home">Back to top ↑</a></div>
    </footer>
  );
}
