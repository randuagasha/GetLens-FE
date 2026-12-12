"use client";

import { useState, type FormEvent } from "react";
import { equipmentCategories, type EquipmentCategory } from "@/data/customer-home";
import { scrollToSection } from "@/lib/scroll-to-section";
import { useHomeState } from "./HomeState";

export default function QuickSearch() {
  const { applyFilters } = useHomeState();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<EquipmentCategory | "All">("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (startDate && endDate && endDate < startDate) {
      setError("Choose an end date that falls on or after your start date.");
      return;
    }
    applyFilters({ query: query.trim(), category, startDate, endDate });
    scrollToSection("equipment");
  }

  return (
    <section className="customer-search customer-shell" aria-labelledby="customer-search-title">
      <div className="customer-search__heading">
        <p className="customer-kicker">Start with the details</p>
        <h2 id="customer-search-title">Find your <em>setup.</em></h2>
      </div>
      <form className="customer-search__form" onSubmit={search}>
        <label className="customer-search__field customer-search__field--keyword">
          <span>What are you looking for?</span>
          <input type="search" name="keyword" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try ‘portrait lens’" maxLength={80} />
        </label>
        <label className="customer-search__field">
          <span>Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value as EquipmentCategory | "All")}>
            <option value="All">All equipment</option>
            {equipmentCategories.map((item) => <option value={item.name} key={item.name}>{item.name}</option>)}
          </select>
        </label>
        <label className="customer-search__field customer-search__field--date">
          <span>From</span>
          <input type="date" aria-label="Rental start date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
        </label>
        <label className="customer-search__field customer-search__field--date">
          <span>Until</span>
          <input type="date" aria-label="Rental end date" min={startDate || undefined} value={endDate} onChange={(event) => setEndDate(event.target.value)} />
        </label>
        <button className="customer-button customer-button--charcoal customer-search__submit" type="submit">Search <span aria-hidden="true">↗</span></button>
      </form>
      <div className="customer-search__foot" aria-live="polite">
        {error ? <p className="customer-search__error" role="alert">{error}</p> : <p>Search the sample collection. Dates are for planning; availability is not live.</p>}
      </div>
    </section>
  );
}
