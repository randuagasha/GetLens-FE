"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import LogoutButton from "@/app/home/LogoutButton";
import Dialog from "./Dialog";
import { useHomeState } from "./HomeState";

export default function CustomerNavbar() {
  const { user } = useHomeState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [borrowingsOpen, setBorrowingsOpen] = useState(false);
  const closeBorrowings = useCallback(() => setBorrowingsOpen(false), []);
  const initial = user.email.trim().charAt(0).toUpperCase();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return <>
    <header className="customer-nav">
      <div className="customer-nav__inner">
        <Link className="customer-wordmark" href="/home" aria-label="GetLens customer home">getlens<span>.</span></Link>
        <button
          className="customer-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="customer-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav id="customer-navigation" className={menuOpen ? "customer-nav__links is-open" : "customer-nav__links"} aria-label="Customer navigation">
          <a href="#home" className="is-active" aria-current="page" onClick={closeMenu}>Home</a>
          <a href="#equipment" onClick={closeMenu}>Explore equipment</a>
          <a href="#packages" onClick={closeMenu}>Packages</a>
          <button type="button" onClick={() => { closeMenu(); setBorrowingsOpen(true); }}>My Borrowings</button>
        </nav>
        <div className="customer-nav__account">
          <div className="customer-profile" aria-label={`Signed in as ${user.email}`}>
            <span className="customer-profile__avatar" aria-hidden="true">{initial}</span>
            <span className="customer-profile__email">{user.email}</span>
          </div>
          <div className="customer-nav__logout"><LogoutButton /></div>
        </div>
      </div>
    </header>
    <Dialog
      open={borrowingsOpen}
      title="My Borrowings"
      eyebrow="Customer account"
      onClose={closeBorrowings}
      footer={<a className="customer-button customer-button--olive" href="#equipment" onClick={closeBorrowings}>Explore sample equipment <span aria-hidden="true">↗</span></a>}
    >
      <p className="customer-dialog__copy">Borrowing history is not connected yet. When rentals are available, this is where your equipment and rental dates will appear.</p>
      <p className="customer-dialog__note">The equipment shown on this page is sample data, not live inventory.</p>
    </Dialog>
  </>;
}
