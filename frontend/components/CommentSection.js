"use client";

import { useEffect, useMemo, useState } from "react";
import {
  formatPostDate,
  getApprovedComments,
  submitComment,
} from "@/lib/api";

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);
  const [doneMsg, setDoneMsg] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        const list = await getApprovedComments(postId);
        if (!cancelled) setComments(list);
      } catch {
        if (!cancelled) setError("Impossible de charger les commentaires.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [postId]);

  const sorted = useMemo(() => {
    return [...comments].sort(
      (a, b) => new Date(a.created_at) - new Date(b.created_at)
    );
  }, [comments]);

  async function reloadComments() {
    try {
      const list = await getApprovedComments(postId);
      setComments(list);
    } catch {
      setError("Impossible de charger les commentaires.");
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setDoneMsg(null);
    setError(null);
    if (!name.trim() || !body.trim()) return;
    setSending(true);
    try {
      await submitComment({
        post_id: postId,
        name: name.trim(),
        email: email.trim() || undefined,
        body: body.trim(),
      });
      setName("");
      setEmail("");
      setBody("");
      setDoneMsg("Merci — votre commentaire est publié.");
      await reloadComments();
    } catch {
      setError("Envoi impossible pour le moment. Réessayez plus tard.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="mt-12 border-t border-ink/10 pt-8">
      <h2 className="font-ui text-[11px] uppercase tracking-[0.2em] text-muted">
        Commentaires
      </h2>
      <p className="mt-2 font-body text-sm text-muted">
        Votre message apparaît tout de suite après envoi.
      </p>

      <div className="mt-8 space-y-4">
        {loading ? (
          <div className="space-y-3">
            <div className="h-16 animate-pulse rounded-sm bg-ink/5" />
            <div className="h-16 animate-pulse rounded-sm bg-ink/5" />
          </div>
        ) : sorted.length ? (
          sorted.map((c) => (
            <article
              key={c.id}
              className="rounded-sm border border-ink/10 bg-card p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-ui text-sm font-medium text-ink">{c.name}</p>
                <p className="font-ui text-xs text-muted">
                  {formatPostDate(c.created_at)}
                </p>
              </div>
              <p className="mt-2 whitespace-pre-wrap font-body text-sm leading-relaxed text-ink/90">
                {c.body}
              </p>
            </article>
          ))
        ) : (
          <p className="font-body text-sm text-muted">
            Soyez le premier à laisser un commentaire.
          </p>
        )}
      </div>

      <form onSubmit={onSubmit} className="mt-10 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="font-ui text-xs uppercase tracking-wide text-muted">
              Nom
            </span>
            <input
              className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none ring-0 focus:border-gold/60"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label className="block">
            <span className="font-ui text-xs uppercase tracking-wide text-muted">
              Email (optionnel)
            </span>
            <input
              type="email"
              className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
        </div>
        <label className="block">
          <span className="font-ui text-xs uppercase tracking-wide text-muted">
            Message
          </span>
          <textarea
            className="mt-2 min-h-[120px] w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </label>

        {error ? (
          <p className="font-ui text-sm text-wine">{error}</p>
        ) : null}
        {doneMsg ? (
          <p className="font-ui text-sm text-ink/80">{doneMsg}</p>
        ) : null}

        <button
          type="submit"
          disabled={sending}
          className="rounded-sm border border-gold/40 bg-gold/10 px-4 py-2 font-ui text-sm text-ink transition hover:bg-gold/15 disabled:opacity-60"
        >
          {sending ? "Envoi…" : "Envoyer"}
        </button>
      </form>
    </section>
  );
}
