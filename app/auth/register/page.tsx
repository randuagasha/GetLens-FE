"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authRequest } from "@/lib/auth-api";

type AgreementDocument = {
  type: "TERMS_AND_CONDITIONS" | "PRIVACY_POLICY";
  version: string;
  title: string;
  sections: { heading: string; paragraphs: string[] }[];
};
type AgreementsResponse = {
  data: { terms: AgreementDocument; privacy: AgreementDocument };
};
type ActiveDocument = {
  key: "terms" | "privacy";
  document: AgreementDocument;
} | null;

function AgreementModal({
  document,
  title,
  onClose,
  onAccept,
}: {
  document: AgreementDocument;
  title: string;
  onClose: () => void;
  onAccept: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [reachedBottom, setReachedBottom] = useState(false);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    setReachedBottom(false);
    element.scrollTop = 0;
    const checkBottom = () =>
      setReachedBottom(
        element.scrollTop + element.clientHeight >= element.scrollHeight - 2,
      );
    checkBottom();
    element.addEventListener("scroll", checkBottom);
    return () => element.removeEventListener("scroll", checkBottom);
  }, [document]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div
      className="auth-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="agreement-title"
      >
        <header className="auth-modal-head">
          <div>
            <p className="auth-eyebrow">
              Dokumen akun · versi {document.version}
            </p>
            <h2 id="agreement-title">{title}</h2>
          </div>
          <button
            className="auth-modal-close"
            type="button"
            aria-label="Tutup dokumen"
            onClick={onClose}
          >
            ×
          </button>
        </header>
        <div className="auth-modal-scroll" ref={scrollRef}>
          {document.sections.map((section) => (
            <section className="auth-doc-section" key={section.heading}>
              <h3>{section.heading}</h3>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
        <footer className="auth-modal-foot">
          <small>
            {reachedBottom
              ? "Anda sudah mencapai akhir dokumen."
              : "Gulir dokumen sampai bagian paling bawah untuk melanjutkan."}
          </small>
          <button
            className="auth-button"
            type="button"
            disabled={!reachedBottom}
            onClick={onAccept}
          >
            Saya setuju
          </button>
        </footer>
      </section>
    </div>
  );
}

function passwordChecks(password: string) {
  return [
    ["8–128 karakter", password.length >= 8 && password.length <= 128],
    ["Huruf besar", /[A-Z]/.test(password)],
    ["Huruf kecil", /[a-z]/.test(password)],
    ["Angka", /\d/.test(password)],
    ["Simbol", /[^A-Za-z0-9]/.test(password)],
  ] as const;
}

export default function RegisterPage() {
  const router = useRouter();
  const [agreements, setAgreements] = useState<
    AgreementsResponse["data"] | null
  >(null);
  const [agreementError, setAgreementError] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [activeDocument, setActiveDocument] = useState<ActiveDocument>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadAgreements = async () => {
    setAgreementError("");
    try {
      const result = await authRequest<AgreementsResponse>("/auth/agreements");
      setAgreements(result.data);
    } catch (cause) {
      setAgreementError(
        cause instanceof Error ? cause.message : "Dokumen belum dapat dimuat.",
      );
    }
  };
  useEffect(() => {
    let cancelled = false;
    authRequest<AgreementsResponse>("/auth/agreements")
      .then((result) => {
        if (!cancelled) setAgreements(result.data);
      })
      .catch((cause: unknown) => {
        if (!cancelled)
          setAgreementError(
            cause instanceof Error
              ? cause.message
              : "Dokumen belum dapat dimuat.",
          );
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const checks = passwordChecks(password);
  const passwordReady = checks.every(([, valid]) => valid);
  const canSubmit = Boolean(
    agreements &&
    email &&
    passwordReady &&
    password === confirmPassword &&
    acceptedTerms &&
    acceptedPrivacy &&
    !loading,
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!passwordReady)
      return setError("Lengkapi semua syarat password terlebih dahulu.");
    if (password !== confirmPassword)
      return setError("Konfirmasi password belum cocok.");
    if (!acceptedTerms || !acceptedPrivacy)
      return setError("Baca dan setujui kedua dokumen sebelum mendaftar.");
    setLoading(true);
    const normalizedEmail = email.trim().toLowerCase();
    sessionStorage.setItem("getlensPendingEmail", normalizedEmail);
    try {
      const result = await authRequest<{
        data: { email: string; resendAfterSeconds: number };
      }>("/auth/register", {
        email: normalizedEmail,
        password,
        acceptedTerms,
        acceptedPrivacyPolicy: acceptedPrivacy,
        acceptedTermsVersion: agreements?.terms.version,
        acceptedPrivacyPolicyVersion: agreements?.privacy.version,
      });
      sessionStorage.setItem(
        "getlensResendUntil",
        String(Date.now() + result.data.resendAfterSeconds * 1000),
      );
      router.push("/auth/verify-email");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Pendaftaran belum berhasil. Coba lagi.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <header className="auth-top">
        <Link className="auth-logo" href="/">
          getlens<span>.</span>
        </Link>
        <Link className="auth-back" href="/">
          Kembali ke beranda
        </Link>
      </header>
      <div className="auth-wrap">
        <section className="auth-card" aria-labelledby="register-title">
          <p className="auth-eyebrow">Mulai dari satu ide</p>
          <h1 id="register-title">Buat akun.</h1>
          <p className="auth-intro">
            Daftar untuk menyiapkan akun GetLens. Verifikasi email diperlukan
            sebelum Anda bisa masuk.
          </p>

          {agreementError && (
            <div className="auth-error" role="alert">
              {agreementError}{" "}
              <button
                className="auth-doc-link"
                type="button"
                onClick={() => void loadAgreements()}
              >
                Coba lagi
              </button>
            </div>
          )}
          {!agreements && !agreementError && (
            <p className="auth-loading" role="status">
              Memuat dokumen persetujuan…
            </p>
          )}

          <form className="auth-form" onSubmit={submit}>
            <div className="auth-field">
              <label htmlFor="register-email">Email</label>
              <input
                className="auth-input"
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="nama@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="auth-field">
              <label htmlFor="register-password">Password</label>
              <div className="auth-password-wrap">
                <input
                  className="auth-input"
                  id="register-password"
                  name="password"
                  type={showPasswords ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  maxLength={128}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  className="auth-show-password"
                  type="button"
                  onClick={() => setShowPasswords(!showPasswords)}
                >
                  {showPasswords ? "Sembunyikan" : "Tampilkan"}
                </button>
              </div>
              <ul className="auth-password-rules" aria-label="Syarat password">
                {checks.map(([label, valid]) => (
                  <li className={valid ? "valid" : ""} key={label}>
                    {valid ? "✓" : "○"} {label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="auth-field">
              <label htmlFor="register-confirm-password">
                Konfirmasi password
              </label>
              <input
                className="auth-input"
                id="register-confirm-password"
                name="confirm-password"
                type={showPasswords ? "text" : "password"}
                autoComplete="new-password"
                required
                maxLength={128}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                aria-invalid={Boolean(
                  confirmPassword && password !== confirmPassword,
                )}
              />
            </div>

            {agreements && (
              <>
                <div className="auth-check-row">
                  <input
                    id="accept-terms"
                    type="checkbox"
                    checked={acceptedTerms}
                    aria-label={`Read and agree to Terms & Conditions, version ${agreements.terms.version}`}
                    onChange={(event) => {
                      if (event.target.checked)
                        setActiveDocument({
                          key: "terms",
                          document: agreements.terms,
                        });
                      else setAcceptedTerms(false);
                    }}
                  />
                  <span>I agree to Terms &amp; Conditions.</span>
                </div>
                <div className="auth-check-row">
                  <input
                    id="accept-privacy"
                    type="checkbox"
                    checked={acceptedPrivacy}
                    aria-label={`Read and agree to Privacy Policy, version ${agreements.privacy.version}`}
                    onChange={(event) => {
                      if (event.target.checked)
                        setActiveDocument({
                          key: "privacy",
                          document: agreements.privacy,
                        });
                      else setAcceptedPrivacy(false);
                    }}
                  />
                  <span>I agree to Privacy Policy.</span>
                </div>
              </>
            )}

            {error && (
              <div className="auth-error" role="alert">
                {error}
                {error.includes("Email verifikasi belum terkirim") && (
                  <p>
                    <Link className="auth-inline-link" href="/verify-email">
                      Buka halaman verifikasi untuk mencoba kirim ulang
                    </Link>
                  </p>
                )}
              </div>
            )}
            <button
              className="auth-button auth-button-wide"
              type="submit"
              disabled={!canSubmit}
            >
              {loading ? "Menyiapkan akun…" : "Daftar dan verifikasi email"}
            </button>
          </form>
          <p className="auth-foot">
            Sudah punya akun? <Link href="/auth/login">Masuk</Link>
          </p>
        </section>
      </div>
      {activeDocument && (
        <AgreementModal
          document={activeDocument.document}
          title={
            activeDocument.key === "terms"
              ? "Terms & Conditions"
              : "Privacy Policy"
          }
          onClose={() => setActiveDocument(null)}
          onAccept={() => {
            if (activeDocument.key === "terms") setAcceptedTerms(true);
            else setAcceptedPrivacy(true);
            setActiveDocument(null);
          }}
        />
      )}
    </main>
  );
}
