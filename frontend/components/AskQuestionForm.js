"use client";

import { useState } from "react";
import { postQaQuestion } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function AskQuestionForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [askerName, setAskerName] = useState("");
  const [askerEmail, setAskerEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);
    if (!title.trim() || !askerName.trim()) return;
    setBusy(true);
    try {
      const q = await postQaQuestion({
        title: title.trim(),
        body: body.trim() || undefined,
        asker_name: askerName.trim(),
        asker_email: askerEmail.trim() || undefined,
      });
      const id = q?.id;
      if (id) router.push(`/questions/${id}`);
      else throw new Error("Réponse invalide");
    } catch {
      setErr("Impossible d’envoyer la question pour le moment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-sm border border-ink/10 bg-card p-5 shadow-warm sm:p-6"
    >
      <h2 className="font-display text-xl text-ink">Poser une question</h2>
      <p className="mt-1 font-body text-sm text-muted">
        La communauté peut répondre ; la réponse de l’équipe apparaît en tête
        lorsqu’elle est publiée.
      </p>
      <div className="mt-5 space-y-4">
        <label className="block">
          <span className="font-ui text-xs uppercase tracking-wide text-muted">
            Sujet
          </span>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
          />
        </label>
        <label className="block">
          <span className="font-ui text-xs uppercase tracking-wide text-muted">
            Détail (optionnel)
          </span>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
            className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="font-ui text-xs uppercase tracking-wide text-muted">
              Votre nom
            </span>
            <input
              required
              value={askerName}
              onChange={(e) => setAskerName(e.target.value)}
              className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
            />
          </label>
          <label className="block">
            <span className="font-ui text-xs uppercase tracking-wide text-muted">
              Email (optionnel)
            </span>
            <input
              type="email"
              value={askerEmail}
              onChange={(e) => setAskerEmail(e.target.value)}
              className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
            />
          </label>
        </div>
        {err ? <p className="font-ui text-sm text-wine">{err}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="rounded-sm border border-gold/40 bg-gold/10 px-4 py-2 font-ui text-sm text-ink hover:bg-gold/15 disabled:opacity-50"
        >
          {busy ? "Envoi…" : "Publier la question"}
        </button>
      </div>
    </form>
  );
}
