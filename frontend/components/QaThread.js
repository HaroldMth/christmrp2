"use client";

import { useState } from "react";
import { formatPostDate, postQaAnswer } from "@/lib/api";

export default function QaAnswerForm({ questionId, onPosted }) {
  const [authorName, setAuthorName] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setErr(null);
    if (!authorName.trim() || !body.trim()) return;
    setBusy(true);
    try {
      await postQaAnswer(questionId, {
        author_name: authorName.trim(),
        body: body.trim(),
      });
      setAuthorName("");
      setBody("");
      onPosted?.();
    } catch {
      setErr("Envoi impossible. Réessayez plus tard.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-8 rounded-sm border border-ink/10 bg-card p-5 shadow-warm"
    >
      <h3 className="font-ui text-[11px] uppercase tracking-[0.2em] text-muted">
        Votre réponse
      </h3>
      <div className="mt-4 space-y-4">
        <label className="block">
          <span className="font-ui text-xs uppercase tracking-wide text-muted">
            Nom affiché
          </span>
          <input
            required
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
          />
        </label>
        <label className="block">
          <span className="font-ui text-xs uppercase tracking-wide text-muted">
            Réponse
          </span>
          <textarea
            required
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
          />
        </label>
        {err ? <p className="font-ui text-sm text-wine">{err}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="rounded-sm border border-gold/40 bg-gold/10 px-4 py-2 font-ui text-sm text-ink hover:bg-gold/15 disabled:opacity-50"
        >
          {busy ? "Publication…" : "Publier la réponse"}
        </button>
      </div>
    </form>
  );
}

export function QaAnswerList({ answers }) {
  if (!answers?.length) {
    return (
      <p className="font-body text-sm text-muted">Pas encore de réponse.</p>
    );
  }
  return (
    <ul className="space-y-4">
      {answers.map((a) => (
        <li
          key={a.id}
          className={`rounded-sm border p-4 ${
            a.is_staff
              ? "border-gold/35 bg-card shadow-warm"
              : "border-ink/10 bg-parchment/80"
          }`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-ui text-sm font-medium text-ink">
              {a.author_name}
              {a.is_staff ? (
                <span className="ml-2 rounded-sm bg-wine/90 px-1.5 py-0.5 text-[10px] font-normal uppercase tracking-wide text-parchment">
                  Équipe
                </span>
              ) : null}
            </span>
            <span className="font-ui text-xs text-muted">
              {formatPostDate(a.created_at)}
            </span>
          </div>
          <p className="mt-2 whitespace-pre-wrap font-body text-sm leading-relaxed text-ink/90">
            {a.body}
          </p>
        </li>
      ))}
    </ul>
  );
}
