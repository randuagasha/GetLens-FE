"use client";

import { useRef, type ReactNode } from "react";
import { editorialEase, gsap, revealEase, ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = root.current;
    if (!element) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(element.querySelectorAll<HTMLElement>(".customer-hero__copy [data-hero-reveal]"), {
        y: 26,
        autoAlpha: 0,
        duration: 1.05,
        stagger: 0.13,
        ease: editorialEase,
        delay: 0.08,
      });
      gsap.fromTo(element.querySelector(".customer-hero__media"),
        { clipPath: "inset(0 0 100% 0)", scale: 1.025 },
        { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.35, delay: 0.18, ease: editorialEase },
      );

      element.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = Array.from(group.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
        if (!items.length) return;
        gsap.fromTo(items,
          { y: 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.92,
            stagger: 0.12,
            ease: revealEase,
            scrollTrigger: {
              trigger: group,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      element.querySelectorAll<HTMLElement>("[data-section-reveal]").forEach((section) => {
        gsap.fromTo(section,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.05,
            ease: revealEase,
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      const progress = element.querySelector(".customer-process__progress");
      const steps = element.querySelector(".customer-process__steps");
      if (progress && steps) {
        const progressMedia = gsap.matchMedia();
        const progressTween = (vertical: boolean) => gsap.fromTo(progress,
          vertical ? { scaleX: 1, scaleY: 0 } : { scaleX: 0, scaleY: 1 },
          {
            scaleX: 1,
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: steps, start: "top 72%", end: "bottom 70%", scrub: 0.65 },
          },
        );
        progressMedia.add("(max-width: 760px)", () => progressTween(true));
        progressMedia.add("(min-width: 761px)", () => progressTween(false));
        ScrollTrigger.refresh();
        return () => progressMedia.revert();
      }
      ScrollTrigger.refresh();
    });

    return () => motion.revert();
  }, { scope: root });

  return <div className="customer-home" ref={root}>{children}</div>;
}
