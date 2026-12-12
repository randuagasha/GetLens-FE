"use client";

import { useState } from "react";
import { authRequest } from "@/lib/auth-api";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    setLoading(true);
    setError("");
    try {
      await authRequest("/auth/logout", {});
      window.location.replace("/login");
    } catch {
      setError("Belum dapat keluar. Periksa koneksi lalu coba lagi.");
      setLoading(false);
    }
  }

  return (
    <div className="user-home-logout">
      {error && <p className="auth-error" role="alert">{error}</p>}
      <button className="auth-button" type="button" onClick={() => void logout()} disabled={loading}>
        {loading ? "Keluar…" : "Keluar"}
      </button>
    </div>
  );
}
