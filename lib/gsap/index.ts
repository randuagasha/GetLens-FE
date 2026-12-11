import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Draggable } from "gsap/Draggable";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother, ScrollToPlugin, Draggable, CustomEase);

export { gsap, useGSAP, ScrollTrigger, ScrollSmoother, ScrollToPlugin, Draggable, CustomEase };
export const editorialEase = CustomEase.create("getlensEditorial", "M0,0 C0.18,0.72 0.22,1 1,1");
export const revealEase = CustomEase.create("getlensReveal", "M0,0 C0.2,0.65 0.3,1 1,1");
export const tactileEase = CustomEase.create("getlensTactile", "M0,0 C0.4,0 0.2,1 1,1");
