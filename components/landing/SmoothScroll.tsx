"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother, ScrollTrigger } from "@/lib/gsap";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || touch || !root.current) return;
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 0.8,
      effects: false, normalizeScroll: false, smoothTouch: 0,
    });
    ScrollTrigger.refresh();
    return () => smoother.kill();
  }, { scope: root });
  return <div id="smooth-wrapper" ref={root}><div id="smooth-content">{children}</div></div>;
}
