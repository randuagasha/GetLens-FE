import { gsap, revealEase } from "@/lib/gsap";

export function revealOnScroll(target: gsap.TweenTarget, trigger: Element, options: { y?: number; stagger?: number; start?: string } = {}) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  gsap.from(target, {
    y: options.y ?? 24, opacity: 0, duration: 1.1, stagger: options.stagger ?? 0.14,
    ease: revealEase, clearProps: "transform,opacity",
    scrollTrigger: {
      trigger,
      start: options.start ?? "top 82%",
      toggleActions: "restart none restart none",
    },
  });
}
