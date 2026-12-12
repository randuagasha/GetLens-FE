"use client";

import Image from "next/image";
import { equipmentImageUrl, formatRupiah, type EquipmentItem } from "@/data/customer-home";

export default function EquipmentListing({
  item,
  index,
  total,
  featured = false,
  onDetails,
}: {
  item: EquipmentItem;
  index: number;
  total: number;
  featured?: boolean;
  onDetails: (item: EquipmentItem) => void;
}) {
  if (featured) {
    return (
      <article className="customer-product-feature" data-section-reveal>
        <button className="customer-product-feature__image" type="button" onClick={() => onDetails(item)} aria-label={`View details for ${item.name}`}>
          <Image src={equipmentImageUrl(item.image, 1200)} alt={item.alt} fill unoptimized sizes="(max-width: 760px) 100vw, 50vw" />
          <span className="customer-product-feature__sample">SAMPLE LISTING</span>
          <span className="customer-product-feature__index">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        </button>
        <div className="customer-product-feature__meta">
          <div>
            <p>{item.category.toUpperCase()} <span>·</span> DEMO ITEM</p>
            <h3>{item.name}</h3>
            <span className="customer-product-feature__spec">{item.specification}</span>
          </div>
          <div className="customer-product-feature__price">
            <strong>{formatRupiah(item.pricePerDay)}</strong><small>/ day</small>
            <button type="button" onClick={() => onDetails(item)}>View details <span aria-hidden="true">↗</span></button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="customer-product-row">
      <button className="customer-product-row__image" type="button" onClick={() => onDetails(item)} aria-label={`View details for ${item.name}`}>
        <Image src={equipmentImageUrl(item.image, 420)} alt={item.alt} fill unoptimized sizes="120px" />
      </button>
      <div className="customer-product-row__copy">
        <p>{item.category.toUpperCase()} <span>·</span> SAMPLE</p>
        <h3>{item.name}</h3>
        <span className="customer-product-row__spec">{item.specification}</span>
      </div>
      <div className="customer-product-row__action">
        <strong>{formatRupiah(item.pricePerDay)}<small>/ day</small></strong>
        <button type="button" onClick={() => onDetails(item)} aria-label={`View details for ${item.name}`}>Details <span aria-hidden="true">↗</span></button>
      </div>
    </article>
  );
}
