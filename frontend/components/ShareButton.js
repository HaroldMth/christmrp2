"use client";

import { useState } from "react";
import { incrementShareCount } from "@/lib/api";

export default function ShareButton({ postId, url, title }) {
  const [busy, setBusy] = useState(false);
  const [hint, setHint] = useState(null);

  async function onShare() {
    setHint(null);
    setBusy(true);
    try {
      await incrementShareCount(postId);
    } catch {
      // still attempt native share / copy
    } finally {
      setBusy(false);
    }

    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        setHint("Merci pour le partage.");
        return;
      }
    } catch {
      // user cancelled share sheet
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      setHint("Lien copié dans le presse-papiers.");
    } catch {
      setHint("Copiez le lien manuellement depuis la barre d’adresse.");
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={onShare}
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-sm border border-ink/15 bg-card px-3 py-2 font-ui text-sm text-ink transition hover:-translate-y-0.5 hover:border-gold/50 disabled:opacity-60"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
          <path
            d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V10Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
        {busy ? "Partage…" : "Partager"}
      </button>
      {hint ? (
        <p className="font-ui text-xs text-muted" role="status">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
