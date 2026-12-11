"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { Draggable, gsap } from "@/lib/gsap";
import { revealOnScroll } from "@/lib/gsap/animations";
import { categories, equipment, imageUrl, packages } from "./data";

const steps = [
  [
    "01",
    "Explore equipment",
    "Browse individual pieces or find a kit made for the kind of work you do.",
  ],
  [
    "02",
    "Choose your dates",
    "Set the borrowing period around your shoot, not the other way around.",
  ],
  [
    "03",
    "Complete payment",
    "Confirm your rental with the available payment method.",
  ],
  [
    "04",
    "Pick up & create",
    "Collect your kit, check it over, and get to making.",
  ],
];

export default function LandingPage() {
  const root = useRef<HTMLElement>(null);
  const gearTrack = useRef<HTMLDivElement>(null);
  const gearViewport = useRef<HTMLDivElement>(null);
  const drag = useRef<Draggable | null>(null);

  useGSAP(
    () => {
      if (!root.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (!reduced) {
        gsap.from(".hero-copy > *", {
          y: 24,
          opacity: 0,
          stagger: 0.16,
          duration: 1.05,
          ease: "getlensEditorial",
          delay: 0.12,
        });
        gsap.from(".hero-photo", {
          scale: 1.04,
          opacity: 0,
          duration: 1.35,
          ease: "getlensEditorial",
          delay: 0.16,
        });
        gsap.to(".hero-photo img", {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
        root.current
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((el) => revealOnScroll(el, el, { stagger: 0.14 }));
        const progress =
          root.current.querySelector<HTMLElement>(".steps-progress");
        if (progress)
          gsap.fromTo(
            progress,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".steps",
                start: "top 68%",
                end: "bottom 72%",
                scrub: 0.5,
              },
            },
          );
      }
      const track = gearTrack.current;
      const viewport = gearViewport.current;
      if (track && viewport && track.scrollWidth > viewport.clientWidth) {
        drag.current = Draggable.create(track, {
          type: "x",
          bounds: { minX: viewport.clientWidth - track.scrollWidth, maxX: 0 },
          edgeResistance: 0.85,
          minimumMovement: 5,
          cursor: "grab",
          activeCursor: "grabbing",
        })[0];
      }
      return () => {
        drag.current?.kill();
        drag.current = null;
      };
    },
    { scope: root },
  );

  const moveGear = (direction: number) => {
    const track = gearTrack.current;
    const viewport = gearViewport.current;
    if (!track || !viewport) return;
    const current = Number(gsap.getProperty(track, "x")) || 0;
    const limit = Math.min(0, viewport.clientWidth - track.scrollWidth);
    gsap.to(track, {
      x: gsap.utils.clamp(
        limit,
        0,
        current + direction * viewport.clientWidth * 0.78,
      ),
      duration: 0.55,
      ease: "getlensEditorial",
    });
  };

  return (
    <main ref={root}>
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark" /> Your creative journey starts here
          </p>
          <h1>
            Capture your
            <br />
            next big <em>idea.</em>
          </h1>
          <p className="hero-description">
            Find the right gear. Create something extraordinary. Rent
            professional photography equipment without the commitment of
            ownership.
          </p>
          <div className="hero-actions">
            <a className="button button-olive" href="#equipment">
              Explore equipment <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#packages">
              View packages <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="hero-footnote">
            Camera equipment borrowing system <span>·</span> Made for the making
          </p>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <Image
              src={imageUrl("photo-1516035069371-29a1b244cc32", 1500)}
              alt="Mirrorless camera, lens and accessories arranged for a shoot"
              width={1000}
              height={1200}
              priority
              unoptimized
            />
          </div>
          <div className="hero-photo-caption">
            <span>THE TOOLS OF THE TRADE</span>
            <span>01 / 04</span>
          </div>
          <div className="hero-stamp" aria-label="Make room for the next idea">
            <span>MAKE ROOM</span>
            <span>FOR THE</span>
            <strong>NEXT IDEA</strong>
          </div>
        </div>
      </section>

      <section className="categories section-shell" id="categories">
        <div className="section-intro category-intro" data-reveal>
          <p className="eyebrow"></p>
          <h2>
            Find your
            <br />
            <em>gear.</em>
          </h2>
          <p>
            Everything you need to bring your creative vision to life. Start
            with a category, then find the piece that feels right.
          </p>
          <a className="text-link" href="#equipment">
            Browse all equipment <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a
              className={`category-tile ${category.className}`}
              href="#equipment"
              key={category.name}
              data-reveal
            >
              <Image
                src={imageUrl(category.image, 850)}
                alt={category.alt}
                width={850}
                height={760}
                loading="lazy"
                unoptimized
              />
              <span className="tile-index">0{index + 1}</span>
              <div className="tile-copy">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
                <span className="tile-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="equipment-section" id="equipment">
        <div className="section-shell equipment-shell">
          <div className="equipment-heading" data-reveal>
            <div>
              <p className="eyebrow"></p>
              <h2>
                Ready for your
                <br />
                <em>next shoot?</em>
              </h2>
            </div>
            <p>
              Good tools make room for better ideas.
              <br />
              Here are a few places to start.
            </p>
          </div>
          <div className="gear-controls">
            <span>
              THE GEAR EDIT <i>05 pieces</i>
            </span>
            <div>
              <button
                type="button"
                aria-label="Previous equipment"
                onClick={() => moveGear(1)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next equipment"
                onClick={() => moveGear(-1)}
              >
                →
              </button>
            </div>
          </div>
          <div
            className="gear-viewport"
            ref={gearViewport}
            aria-label="Featured equipment, draggable carousel"
          >
            <div className="gear-track" ref={gearTrack}>
              {equipment.map((item, index) => (
                <article className="product-card" key={item.name} data-reveal>
                  <div className="product-photo">
                    <Image
                      src={imageUrl(item.image, 780)}
                      alt={item.alt}
                      width={780}
                      height={820}
                      loading="lazy"
                      unoptimized
                    />
                    <span className="availability">
                      <i /> Available
                    </span>
                    <span className="product-count">0{index + 1}</span>
                  </div>
                  <div className="product-info">
                    <p>{item.category}</p>
                    <h3>{item.name}</h3>
                    <div className="product-meta">
                      <span>
                        {item.price} <small>/ day</small>
                      </span>
                      <a
                        href="#packages"
                        aria-label={`View details for ${item.name}`}
                      >
                        View details <b aria-hidden="true">↗</b>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <p className="drag-hint">
            Drag to browse <span aria-hidden="true">↔</span>
          </p>
        </div>
      </section>

      <section className="packages-section section-shell" id="packages">
        <div className="package-heading" data-reveal>
          <p className="eyebrow"></p>
          <h2>
            The perfect setup,
            <br />
            <em>together.</em>
          </h2>
          <p>
            Curated equipment combinations for every kind of creative project.
          </p>
        </div>
        <div className="package-list">
          {packages.map((pack, index) => (
            <article
              key={pack.name}
              className={`package-row ${pack.featured ? "package-featured" : ""}`}
              data-reveal
            >
              <span className="package-index">0{index + 1}</span>
              <div className="package-image">
                <Image
                  src={imageUrl(pack.image, 760)}
                  alt={`${pack.name} camera equipment collection`}
                  width={760}
                  height={600}
                  loading="lazy"
                  unoptimized
                />
              </div>
              <div className="package-copy">
                <p className="eyebrow">{pack.pieces}</p>
                <h3>{pack.name}</h3>
                <p>{pack.note}</p>
                <span className="package-pieces">
                  Includes {pack.pieces.toLowerCase()}
                </span>
              </div>
              <div className="package-price">
                <span>
                  {pack.price}
                  <small> / day</small>
                </span>
                <a href="#equipment">
                  View package <b aria-hidden="true">↗</b>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" id="how-it-works">
        <div className="section-shell process-shell">
          <div className="process-heading" data-reveal>
            <p className="eyebrow"></p>
            <h2>
              Simple gear.
              <br />
              <em>Seamless process.</em>
            </h2>
            <p>Four thoughtful steps between the spark and the shutter.</p>
          </div>
          <div className="steps">
            <span className="steps-progress" />
            {steps.map(([number, title, description]) => (
              <article className="step" key={number} data-reveal>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta" id="start">
        <div className="cta-inner section-shell" data-reveal>
          <p className="eyebrow"></p>
          <h2>
            Your next creation
            <br />
            starts <em>here.</em>
          </h2>
          <p>Get the equipment you need. Focus on what you love creating.</p>
          <a href="#equipment" className="button button-cream">
            Explore equipment <span aria-hidden="true">↗</span>
          </a>
          <span className="cta-mark" aria-hidden="true">
            GL.
          </span>
        </div>
      </section>
    </main>
  );
}
