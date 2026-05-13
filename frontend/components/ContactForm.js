"use client";

import { useState } from "react";
import { useToast } from "@/components/ToastProvider";

export default function ContactForm() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    showToast("Message reçu — nous vous répondrons dès que possible.");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 max-w-xl space-y-4">
      <label className="block">
        <span className="font-ui text-xs uppercase tracking-wide text-muted">
          Nom
        </span>
        <input
          className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>
      <label className="block">
        <span className="font-ui text-xs uppercase tracking-wide text-muted">
          Email
        </span>
        <input
          type="email"
          className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>
      <label className="block">
        <span className="font-ui text-xs uppercase tracking-wide text-muted">
          Message
        </span>
        <textarea
          className="mt-2 min-h-[140px] w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </label>
      <button
        type="submit"
        className="rounded-sm border border-gold/40 bg-gold/10 px-4 py-2 font-ui text-sm text-ink transition hover:bg-gold/15"
      >
        Envoyer
      </button>
    </form>
  );
}
