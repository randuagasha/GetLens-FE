"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authRequest, AuthRequestError } from "@/lib/auth-api";
import LogoutButton from "./LogoutButton";

type SessionUser = { id: string; email: string; role: "USER" | "ADMIN"; isEmailVerified: boolean };

export default function UserHome() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    authRequest<{ data: { user: SessionUser } }>("/auth/me")
      .then(({ data }) => {
        if (!active) return;
        if (data.user.role !== "USER") {
          window.location.replace("/");
          return;
        }
        if (!data.user.isEmailVerified) {
          window.location.replace("/login");
          return;
        }
        setUser(data.user);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        if (cause instanceof AuthRequestError && (cause.status === 401 || cause.status === 403)) {
          window.location.replace("/login");
          return;
        }
        setError(cause instanceof Error ? cause.message : "Sesi belum dapat diperiksa.");
      });
    return () => { active = false; };
  }, []);

  return (
    <main className="auth-page user-home-page">
      <header className="auth-top">
        <Link className="auth-logo" href="/">getlens<span>.</span></Link>
        <Link className="auth-back" href="/">Jelajahi GetLens</Link>
      </header>
      <section className="user-home-card" aria-labelledby="user-home-title" aria-live="polite">
        <p className="auth-eyebrow">Ruang kreatif Anda</p>
        {user ? <>
          <h1 id="user-home-title">Welcome to GetLens.</h1>
          <p className="auth-intro">You are successfully logged in as a customer.</p>
          <div className="user-home-identity">
            <span>Email akun</span>
            <strong>{user.email}</strong>
          </div>
          <LogoutButton />
        </> : error ? <>
          <h1 id="user-home-title">Sesi belum dapat diperiksa.</h1>
          <p className="auth-intro">{error}</p>
          <button className="auth-button" type="button" onClick={() => window.location.reload()}>Coba lagi</button>
        </> : <>
          <h1 id="user-home-title">Memeriksa sesi GetLens…</h1>
          <p className="auth-intro">Sebentar, kami sedang memastikan akun Anda.</p>
        </>}
      </section>
    </main>
  );
}
