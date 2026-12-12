"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { authRequest, AuthRequestError } from "@/lib/auth-api";
import type { EquipmentCategory } from "@/data/customer-home";

export type CustomerUser = {
  id: string;
  email: string;
  role: "USER" | "ADMIN";
  isEmailVerified: boolean;
};

export type EquipmentFilters = {
  query: string;
  category: EquipmentCategory | "All";
  startDate: string;
  endDate: string;
};

type HomeStateValue = {
  user: CustomerUser;
  filters: EquipmentFilters;
  applyFilters: (filters: EquipmentFilters) => void;
  resetFilters: () => void;
};

const emptyFilters: EquipmentFilters = { query: "", category: "All", startDate: "", endDate: "" };
const HomeStateContext = createContext<HomeStateValue | null>(null);

export function useHomeState() {
  const context = useContext(HomeStateContext);
  if (!context) throw new Error("useHomeState must be used inside HomeStateProvider");
  return context;
}

export default function HomeStateProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [sessionError, setSessionError] = useState("");
  const [filters, setFilters] = useState(emptyFilters);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    authRequest<{ data: { user: CustomerUser } }>("/auth/me")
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
        setSessionError(cause instanceof Error ? cause.message : "Sesi belum dapat diperiksa.");
      });
    return () => { active = false; };
  }, [attempt]);

  const value = useMemo<HomeStateValue | null>(() => user ? ({
    user,
    filters,
    applyFilters: setFilters,
    resetFilters: () => setFilters(emptyFilters),
  }) : null, [filters, user]);

  if (!user) {
    return (
      <main className="customer-session-state">
        <Link className="customer-wordmark" href="/">getlens<span>.</span></Link>
        <section aria-live="polite">
          <p className="customer-kicker">Customer access</p>
          <h1>{sessionError ? "We couldn't verify your session." : "Preparing your creative space."}</h1>
          <p>{sessionError || "A moment while we confirm your GetLens account."}</p>
          {sessionError && <button type="button" className="customer-button customer-button--olive" onClick={() => { setUser(null); setSessionError(""); setAttempt((value) => value + 1); }}>Try again</button>}
        </section>
      </main>
    );
  }

  return <HomeStateContext.Provider value={value}>{children}</HomeStateContext.Provider>;
}
