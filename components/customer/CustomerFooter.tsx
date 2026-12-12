"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Dialog from "./Dialog";
import { authRequest } from "@/lib/auth-api";
import { equipmentCategories, type EquipmentCategory } from "@/data/customer-home";
import { scrollToSection } from "@/lib/scroll-to-section";
import { useHomeState } from "./HomeState";

type PublicDocument = {
  type: string;
  version: string;
  title: string;
  sections: { heading: string; paragraphs: string[] }[];
};
type AgreementDocuments = { data: { terms: PublicDocument; privacy: PublicDocument } };
type DocumentKey = "terms" | "privacy";

export default function CustomerFooter() {
  const { applyFilters, filters } = useHomeState();
  const [activeDocument, setActiveDocument] = useState<DocumentKey | null>(null);
  const [documents, setDocuments] = useState<AgreementDocuments["data"] | null>(null);
  const [documentError, setDocumentError] = useState("");
  const [documentAttempt, setDocumentAttempt] = useState(0);
  const closeDocument = useCallback(() => setActiveDocument(null), []);

  useEffect(() => {
    if (!activeDocument) return;
    let active = true;
    authRequest<AgreementDocuments>("/auth/agreements")
      .then(({ data }) => { if (active) setDocuments(data); })
      .catch((cause: unknown) => { if (active) setDocumentError(cause instanceof Error ? cause.message : "The document could not be loaded."); });
    return () => { active = false; };
  }, [activeDocument, documentAttempt]);

  function exploreCategory(category: EquipmentCategory) {
    applyFilters({ ...filters, category, query: "" });
    scrollToSection("equipment");
  }

  function openDocument(key: DocumentKey) {
    setDocumentError("");
    setActiveDocument(key);
  }

  const document = activeDocument === "terms" ? documents?.terms : activeDocument === "privacy" ? documents?.privacy : null;

  return <>
    <footer className="customer-footer">
      <div className="customer-shell customer-footer__main">
        <div className="customer-footer__brand">
          <Link className="customer-wordmark" href="/home">getlens<span>.</span></Link>
          <p>Camera Equipment Borrowing System. Good tools, for the frames only you can make.</p>
        </div>
        <nav className="customer-footer__column" aria-label="GetLens navigation">
          <h2>On this page</h2>
          <a href="#home">Home</a>
          <a href="#equipment">Explore equipment</a>
          <a href="#packages">Packages</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <nav className="customer-footer__column" aria-label="Equipment categories">
          <h2>Equipment</h2>
          {equipmentCategories.map((category) => <button type="button" key={category.name} onClick={() => exploreCategory(category.name)}>{category.name}</button>)}
        </nav>
        <div className="customer-footer__column">
          <h2>Account & information</h2>
          <button type="button" onClick={() => openDocument("terms")}>Terms &amp; Conditions</button>
          <button type="button" onClick={() => openDocument("privacy")}>Privacy Policy</button>
          <span>Borrowing history is not available yet.</span>
        </div>
      </div>
      <div className="customer-shell customer-footer__bottom">
        <span>© 2026 GetLens</span>
        <span>Sample catalog · Not live inventory</span>
      </div>
    </footer>

    <Dialog
      open={Boolean(activeDocument)}
      title={activeDocument === "terms" ? "Terms & Conditions" : "Privacy Policy"}
      eyebrow={document ? `Version ${document.version}` : "GetLens account information"}
      onClose={closeDocument}
      footer={<button className="customer-button customer-button--charcoal" type="button" onClick={closeDocument}>Close document</button>}
    >
      {document ? <div className="customer-legal-document">
        {document.sections.map((section) => <section key={section.heading}>
          <h3>{section.heading}</h3>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>)}
      </div> : documentError ? <div className="customer-legal-document" role="alert"><p>{documentError}</p><button className="customer-text-link" type="button" onClick={() => { setDocuments(null); setDocumentError(""); setDocumentAttempt((value) => value + 1); }}>Try again <span aria-hidden="true">↗</span></button></div> : <p className="customer-dialog__copy">Loading the current document…</p>}
    </Dialog>
  </>;
}
