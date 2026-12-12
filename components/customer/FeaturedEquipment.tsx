"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import Dialog from "./Dialog";
import EquipmentListing from "./EquipmentListing";
import { equipmentImageUrl, formatRupiah, sampleEquipment, type EquipmentItem } from "@/data/customer-home";
import { scrollToSection } from "@/lib/scroll-to-section";
import { useHomeState } from "./HomeState";

export default function FeaturedEquipment() {
  const { filters, resetFilters } = useHomeState();
  const [activeItem, setActiveItem] = useState<EquipmentItem | null>(null);
  const closeDialog = useCallback(() => setActiveItem(null), []);
  const matches = useMemo(() => sampleEquipment.filter((item) => {
    const categoryMatch = filters.category === "All" || item.category === filters.category;
    const query = filters.query.toLowerCase();
    const textMatch = !query || `${item.name} ${item.category} ${item.description} ${item.specification}`.toLowerCase().includes(query);
    return categoryMatch && textMatch;
  }), [filters.category, filters.query]);
  const lead = matches[0];
  const list = matches.slice(1);

  return <>
    <section className="customer-equipment" id="equipment" aria-labelledby="customer-equipment-title">
      <div className="customer-shell">
        <header className="customer-equipment__heading" data-section-reveal>
          <div>
            <p className="customer-kicker">The GetLens sample edit</p>
            <h2 id="customer-equipment-title">A few good <em>tools.</em></h2>
          </div>
          <p>Named gear for the moments when the right tool makes the difference.</p>
        </header>
        <div className="customer-equipment__toolbar">
          <p aria-live="polite"><span>{String(matches.length).padStart(2, "0")}</span> SAMPLE {matches.length === 1 ? "ITEM" : "ITEMS"}{filters.category !== "All" ? ` / ${filters.category.toUpperCase()}` : " / ALL CATEGORIES"}</p>
          <button type="button" onClick={() => { resetFilters(); scrollToSection("equipment"); }}>View all equipment <span aria-hidden="true">↗</span></button>
        </div>

        {lead ? <div className="customer-equipment__composition">
          <EquipmentListing item={lead} index={0} total={matches.length} featured onDetails={setActiveItem} />
          <div className="customer-product-list" aria-label="More sample equipment" data-reveal-group>
            {list.map((item, index) => <EquipmentListing key={item.id} item={item} index={index + 1} total={matches.length} onDetails={setActiveItem} />)}
          </div>
        </div> : <div className="customer-equipment__empty" role="status">
          <p className="customer-kicker">No match in the sample edit</p>
          <h3>Try a different name or category.</h3>
          <p>The search only covers the six sample listings shown in this demo.</p>
          <button className="customer-text-link" type="button" onClick={resetFilters}>Clear search <span aria-hidden="true">↗</span></button>
        </div>}

        {filters.startDate || filters.endDate ? <p className="customer-equipment__date-note">Planning dates: {filters.startDate || "not set"} — {filters.endDate || "not set"}. Dates do not confirm inventory.</p> : null}
        <p className="customer-equipment__disclaimer">Sample equipment and daily rates for layout preview only. Availability is not connected to live inventory.</p>
      </div>
    </section>

    <Dialog
      open={Boolean(activeItem)}
      title={activeItem?.name || "Equipment details"}
      eyebrow={activeItem ? `${activeItem.category} / sample listing` : undefined}
      onClose={closeDialog}
      footer={activeItem && <div className="customer-detail-price"><span>Sample daily rate</span><strong>{formatRupiah(activeItem.pricePerDay)} / day</strong></div>}
    >
      {activeItem && <div className="customer-product-detail">
        <div className="customer-product-detail__image"><Image src={equipmentImageUrl(activeItem.image, 980)} alt={activeItem.alt} fill unoptimized sizes="(max-width: 620px) 88vw, 560px" /></div>
        <p>{activeItem.description}</p>
        <p className="customer-dialog__note">{activeItem.specification}</p>
        <p className="customer-dialog__note">Demo item only. This page does not confirm real stock or accept a booking.</p>
      </div>}
    </Dialog>
  </>;
}
