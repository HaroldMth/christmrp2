"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setToken } from "@/lib/auth";
import { loginWithPassword } from "@/lib/supabaseAuth";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const token = await loginWithPassword(email.trim(), password);
      setToken(token);
      let next = "/admin/posts";
      if (typeof window !== "undefined") {
        const q = new URLSearchParams(window.location.search).get("next");
        if (q && q.startsWith("/admin")) next = q;
      }
      router.replace(next);
    } catch (err) {
      setError(err?.message || "Connexion impossible.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-6 py-16">
      <div className="rounded-sm border border-white/10 bg-slate-900 p-8 shadow-xl">
        <h1 className="text-xl font-semibold text-white">Connexion</h1>
        <p className="mt-2 text-sm text-white/55">
          Accès réservé à l’équipe Christ Ma Réponse.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-xs uppercase tracking-wide text-white/45">
              Email
            </span>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-sm border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-[#B8860B]/45"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-wide text-white/45">
              Mot de passe
            </span>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-sm border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-[#B8860B]/45"
              required
            />
          </label>

          {error ? (
            <p className="text-sm text-red-200" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-sm border border-[#B8860B]/45 bg-[#B8860B]/15 px-3 py-2 text-sm font-medium text-white hover:bg-[#B8860B]/25 disabled:opacity-50"
          >
            {busy ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
