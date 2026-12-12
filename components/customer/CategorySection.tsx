"use client";

import Image from "next/image";
import { equipmentCategories, equipmentImageUrl, type EquipmentCategory } from "@/data/customer-home";
import { scrollToSection } from "@/lib/scroll-to-section";
import { useHomeState } from "./HomeState";

export default function CategorySection() {
  const { applyFilters, filters } = useHomeState();
  const cameraCategory = equipmentCategories[0];
  const smallerCategories = equipmentCategories.slice(1);

  function selectCategory(category: EquipmentCategory) {
    applyFilters({ ...filters, category, query: "" });
    scrollToSection("equipment");
  }

  return (
    <section className="customer-categories customer-shell" id="categories" aria-labelledby="customer-categories-title">
      <header className="customer-section-heading" data-section-reveal>
        <p className="customer-kicker">A good place to begin</p>
        <h2 id="customer-categories-title">Find your <em>gear.</em></h2>
        <p>Start with a category, then choose the pieces that suit the way you want to work.</p>
      </header>
      <div className="customer-category-layout">
        <button className="customer-category-feature" type="button" onClick={() => selectCategory(cameraCategory.name)}>
          <Image src={equipmentImageUrl(cameraCategory.image, 1100)} alt="" fill unoptimized sizes="(max-width: 760px) 100vw, 55vw" />
          <span className="customer-category-feature__top">01 / CAMERA BODIES</span>
          <span className="customer-category-feature__caption">
            <span><strong>{cameraCategory.name}</strong><small>{cameraCategory.description}</small></span>
            <span className="customer-category-arrow" aria-hidden="true">↗</span>
          </span>
        </button>
        <div className="customer-category-list" data-reveal-group>
          {smallerCategories.map((category, index) => (
            <button className={`customer-category-row customer-category-row--${index + 1}`} type="button" key={category.name} onClick={() => selectCategory(category.name)}>
              <span className="customer-category-row__image">
                <Image src={equipmentImageUrl(category.image, 460)} alt="" fill unoptimized sizes="(max-width: 760px) 28vw, 18vw" />
              </span>
              <span className="customer-category-row__copy">
                <small>0{index + 2}</small>
                <strong>{category.name}</strong>
                <span>{category.description}</span>
              </span>
              <span className="customer-category-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>
      <p className="customer-categories__note">Four ways into the kit. All listings below are sample equipment.</p>
    </section>
  );
}
