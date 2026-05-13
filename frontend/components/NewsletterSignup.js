"use client";

import { useState } from "react";
import { useToast } from "@/components/ToastProvider";

export default function NewsletterSignup() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    showToast("Merci — nous vous tiendrons informé très bientôt.");
    setEmail("");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end"
    >
      <label className="block flex-1">
        <span className="sr-only">Email</span>
        <input
          type="email"
          placeholder="votre@email.fr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
        />
      </label>
      <button
        type="submit"
        className="rounded-sm border border-gold/40 bg-gold/10 px-4 py-2 font-ui text-sm text-ink transition hover:bg-gold/15"
      >
        S’inscrire
      </button>
    </form>
  );
}
