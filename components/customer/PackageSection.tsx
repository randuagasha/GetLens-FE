"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Dialog from "./Dialog";
import { equipmentImageUrl, equipmentPackages, formatRupiah, type EquipmentPackage } from "@/data/customer-home";
import { scrollToSection } from "@/lib/scroll-to-section";
import { useHomeState } from "./HomeState";

const featuredPackage = equipmentPackages.find((item) => item.feature)!;
const otherPackages = equipmentPackages.filter((item) => !item.feature);

export default function PackageSection() {
  const [activePackage, setActivePackage] = useState<EquipmentPackage | null>(null);
  const closeDialog = useCallback(() => setActivePackage(null), []);
  const { resetFilters } = useHomeState();

  function browseGear() {
    closeDialog();
    resetFilters();
    scrollToSection("equipment");
  }

  return <>
    <section className="customer-packages" id="packages" aria-labelledby="customer-packages-title">
      <div className="customer-shell">
        <header className="customer-packages__heading" data-section-reveal>
          <p className="customer-kicker">Made to work together</p>
          <h2 id="customer-packages-title">The right setup, <em>together.</em></h2>
          <p>Fixed equipment combinations for the projects that need more than one piece.</p>
        </header>
        <div className="customer-package-spread">
          <article className="customer-package-feature" data-section-reveal>
            <div className="customer-package-feature__image">
              <Image src={equipmentImageUrl(featuredPackage.image, 1200)} alt={featuredPackage.alt} fill unoptimized sizes="(max-width: 760px) 100vw, 52vw" />
              <span>01 / THE FIELD KIT</span>
            </div>
            <div className="customer-package-feature__copy">
              <p className="customer-kicker">A sample bundle</p>
              <h3>{featuredPackage.name}</h3>
              <p>{featuredPackage.note}</p>
              <ul>{featuredPackage.includes.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="customer-package-feature__bottom">
                <p><strong>From {formatRupiah(featuredPackage.pricePerDay)}</strong><span> / day · sample rate</span></p>
                <button className="customer-button customer-button--cream" type="button" onClick={() => setActivePackage(featuredPackage)}>Explore package <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          </article>
          <div className="customer-package-list" data-reveal-group>
            {otherPackages.map((item, index) => <article className="customer-package-row" key={item.id}>
              <span className="customer-package-row__number">0{index + 2}</span>
              <div className="customer-package-row__image"><Image src={equipmentImageUrl(item.image, 560)} alt={item.alt} fill unoptimized sizes="(max-width: 760px) 100px, 180px" /></div>
              <div className="customer-package-row__copy">
                <p>FIXED SAMPLE KIT</p>
                <h3>{item.name}</h3>
                <span>{item.includes.join(" · ")}</span>
              </div>
              <div className="customer-package-row__action">
                <strong>{formatRupiah(item.pricePerDay)}<small>/ day</small></strong>
                <button type="button" onClick={() => setActivePackage(item)}>Explore package <span aria-hidden="true">↗</span></button>
              </div>
            </article>)}
          </div>
        </div>
        <p className="customer-packages__disclaimer">Package contents and rates are sample data. Components are fixed and cannot be edited here.</p>
      </div>
    </section>

    <Dialog
      open={Boolean(activePackage)}
      title={activePackage?.name || "Equipment package"}
      eyebrow="Fixed sample bundle"
      onClose={closeDialog}
      footer={activePackage && <div className="customer-detail-price"><span>Sample daily rate</span><strong>{formatRupiah(activePackage.pricePerDay)} / day</strong></div>}
    >
      {activePackage && <div className="customer-package-detail">
        <div className="customer-package-detail__image"><Image src={equipmentImageUrl(activePackage.image, 1000)} alt={activePackage.alt} fill unoptimized sizes="(max-width: 620px) 88vw, 560px" /></div>
        <p>{activePackage.note}</p>
        <h3>Included in this setup</h3>
        <ul>{activePackage.includes.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="customer-dialog__note">Demo bundle only. Availability, rental dates, and checkout are not connected.</p>
        <button className="customer-button customer-button--olive" type="button" onClick={browseGear}>See sample equipment <span aria-hidden="true">↗</span></button>
      </div>}
    </Dialog>
  </>;
}
