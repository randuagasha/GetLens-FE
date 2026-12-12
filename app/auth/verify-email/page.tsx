"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { authRequest } from "@/lib/auth-api";

type ResponseBody = { data: { resendAfterSeconds?: number; verified?: boolean }; message?: string };

export default function VerifyEmailPage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [remaining, setRemaining] = useState(0);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let interval = 0;
    const frame = window.requestAnimationFrame(() => {
      setEmail(sessionStorage.getItem("getlensPendingEmail") || "");
      const until = Number(sessionStorage.getItem("getlensResendUntil") || 0);
      const update = () => setRemaining(Math.max(0, Math.ceil((until - Date.now()) / 1000)));
      update();
      interval = window.setInterval(update, 500);
    });
    return () => { window.cancelAnimationFrame(frame); if (interval) window.clearInterval(interval); };
  }, []);

  function setResendCooldown(seconds: number) {
    const until = Date.now() + seconds * 1000;
    sessionStorage.setItem("getlensResendUntil", String(until));
    setRemaining(seconds);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (code.length !== 6) return setError("Masukkan semua 6 angka dari email verifikasi.");
    setLoading(true);
    const normalizedEmail = email.trim().toLowerCase();
    try {
      await authRequest<ResponseBody>("/auth/verify-email", { email: normalizedEmail, otp: code });
      setVerified(true);
      sessionStorage.removeItem("getlensResendUntil");
      sessionStorage.removeItem("getlensPendingEmail");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Kode belum dapat diverifikasi. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (remaining > 0 || resending || !email) return;
    setError("");
    setMessage("");
    setResending(true);
    const normalizedEmail = email.trim().toLowerCase();
    try {
      const result = await authRequest<ResponseBody>("/auth/resend-otp", { email: normalizedEmail });
      setResendCooldown(result.data.resendAfterSeconds || 60);
      setMessage(result.message || "Jika pendaftaran menunggu verifikasi, ikuti petunjuk yang dikirim ke email.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Permintaan kirim ulang belum berhasil.");
    } finally {
      setResending(false);
    }
  }

  return (
    <main className="auth-page">
      <header className="auth-top"><Link className="auth-logo" href="/">getlens<span>.</span></Link><Link className="auth-back" href="/auth/register">Kembali ke pendaftaran</Link></header>
      <div className="auth-wrap">
        <section className="auth-card" aria-labelledby="verify-title">
          {verified ? <>
            <div className="auth-success-mark" aria-hidden="true">✓</div><p className="auth-eyebrow">Email terverifikasi</p><h1 id="verify-title">Akun siap.</h1>
            <p className="auth-intro">Alamat email Anda berhasil diverifikasi. Masuk untuk melanjutkan ke GetLens.</p>
            <Link className="auth-button auth-button-wide" href="/auth/login">Masuk ke GetLens</Link>
          </> : <>
            <p className="auth-eyebrow">Satu langkah lagi</p><h1 id="verify-title">Cek emailmu.</h1>
            <p className="auth-intro">Masukkan kode 6 angka yang dikirim ke alamat email pendaftaran. Kode berlaku selama 5 menit.</p>
            <form className="auth-form" onSubmit={submit}>
              <div className="auth-field"><label htmlFor="verify-email">Email pendaftaran</label><input className="auth-input" id="verify-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="nama@email.com" value={email} onChange={(event) => { setEmail(event.target.value); sessionStorage.setItem("getlensPendingEmail", event.target.value.trim().toLowerCase()); }} /></div>
              <div className="auth-field"><label htmlFor="verification-code">Kode verifikasi</label><input className="auth-input auth-code" id="verification-code" name="otp" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} minLength={6} required placeholder="000000" value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} aria-describedby="otp-help" /><span id="otp-help" className="auth-loading">Hanya angka. Anda juga bisa menempelkan kode dari email.</span></div>
              {error && <div className="auth-error" role="alert">{error}</div>}
              {message && <div className="auth-info" role="status">{message}</div>}
              <button className="auth-button auth-button-wide" type="submit" disabled={loading || code.length !== 6 || !email}>{loading ? "Memeriksa kode…" : "Verifikasi email"}</button>
            </form>
            <div className="auth-resend" style={{ marginTop: 18 }}><span>{remaining > 0 ? `Kirim ulang tersedia dalam ${remaining} detik` : "Belum menerima email?"}</span><button className="auth-button auth-button-secondary" type="button" disabled={remaining > 0 || resending || !email} onClick={() => void resend()}>{resending ? "Mengirim…" : "Kirim ulang kode"}</button></div>
          </>}
          <p className="auth-foot">Butuh bantuan? <a href="mailto:hello@getlens.example">Hubungi GetLens</a></p>
        </section>
      </div>
    </main>
  );
}
