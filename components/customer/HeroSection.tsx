import Image from "next/image";
import Link from "next/link";
import { equipmentImageUrl } from "@/data/customer-home";

export default function HeroSection() {
  return (
    <section className="customer-hero customer-shell" id="home" aria-labelledby="customer-hero-title">
      <div className="customer-hero__copy">
        <p className="customer-kicker" data-hero-reveal><span className="customer-kicker__rule" /> Camera gear, on your terms</p>
        <h1 id="customer-hero-title" data-hero-reveal>
          Capture your
          <br />
          next big <em>idea.</em>
        </h1>
        <p className="customer-hero__description" data-hero-reveal>
          Find the right camera gear for every perspective. Explore quality equipment and flexible rental packages designed to bring your creative vision to life.
        </p>
        <div className="customer-hero__actions" data-hero-reveal>
          <Link className="customer-button customer-button--olive" href="#equipment">Explore equipment <span aria-hidden="true">↗</span></Link>
          <Link className="customer-text-link" href="#packages">Discover packages <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="customer-hero__folio" data-hero-reveal>
          <span>CAMERAS · LENSES · SUPPORT</span>
          <span>01 — 06 / SAMPLE EDITION</span>
        </div>
      </div>
      <figure className="customer-hero__media">
        <Image
          src={equipmentImageUrl("photo-1516035069371-29a1b244cc32", 1600)}
          alt="Mirrorless camera and lens arranged for a photography shoot"
          fill
          priority
          unoptimized
          sizes="(max-width: 760px) 100vw, 58vw"
        />
        <figcaption>
          <span>THE TOOLS BEHIND THE FRAME</span>
          <span>GETLENS / FIELD NOTE 01</span>
        </figcaption>
      </figure>
    </section>
  );
}
