import Image from "next/image";
import Link from "next/link";
import { equipmentImageUrl } from "@/data/customer-home";

export default function EditorialBanner() {
  return (
    <section className="customer-editorial customer-shell" aria-labelledby="customer-editorial-title">
      <figure className="customer-editorial__image" data-section-reveal>
        <Image
          src={equipmentImageUrl("photo-1492691527719-9d1e07e534b4", 1400)}
          alt="Photographer preparing a camera before a shoot"
          fill
          unoptimized
          sizes="(max-width: 760px) 100vw, 58vw"
        />
        <figcaption>ON LOCATION / PREPARE FOR THE FRAME</figcaption>
      </figure>
      <div className="customer-editorial__copy" data-section-reveal>
        <p className="customer-kicker">A note for the next shoot</p>
        <h2 id="customer-editorial-title">Every frame starts with the <em>right gear.</em></h2>
        <p>Choose a camera, change a lens, or bring a whole setup. The important part is what you make with it.</p>
        <Link className="customer-text-link" href="#equipment">Explore the sample edit <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
