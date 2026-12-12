"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authRequest } from "@/lib/auth-api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await authRequest<{ data: { user: { role: "USER" | "ADMIN" } } }>("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });
      router.replace(result.data.user.role === "USER" ? "/home" : "/");
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Belum dapat masuk. Coba lagi.";
      setError(message);
      if (message.toLowerCase().includes("verifikasi email")) sessionStorage.setItem("getlensPendingEmail", email.trim().toLowerCase());
    } finally {
      setLoading(false);
    }
  }

  const needsVerification = error.toLowerCase().includes("verifikasi email");

  return (
    <main className="auth-page">
      <header className="auth-top"><Link className="auth-logo" href="/">getlens<span>.</span></Link><Link className="auth-back" href="/">Kembali ke beranda</Link></header>
      <div className="auth-wrap"><section className="auth-card" aria-labelledby="login-title">
        <p className="auth-eyebrow">Selamat datang kembali</p><h1 id="login-title">Masuk.</h1><p className="auth-intro">Masuk ke akun GetLens yang sudah diverifikasi.</p>
        <form className="auth-form" onSubmit={submit}>
          <div className="auth-field"><label htmlFor="login-email">Email</label><input className="auth-input" id="login-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="nama@email.com" value={email} onChange={(event) => setEmail(event.target.value)} /></div>
          <div className="auth-field"><label htmlFor="login-password">Password</label><div className="auth-password-wrap"><input className="auth-input" id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} /><button className="auth-show-password" type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Sembunyikan" : "Tampilkan"}</button></div></div>
          {error && <div className="auth-error" role="alert">{error}{needsVerification && <p><Link className="auth-inline-link" href="/verify-email">Verifikasi email sekarang</Link></p>}</div>}
          <button className="auth-button auth-button-wide" type="submit" disabled={loading || !email || !password}>{loading ? "Memeriksa akun…" : "Masuk"}</button>
        </form>
        <p className="auth-foot">Belum punya akun? <Link href="/auth/register">Buat akun</Link></p>
      </section></div>
    </main>
  );
}
