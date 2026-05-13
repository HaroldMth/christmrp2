"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { formatPostDate, getQaQuestion } from "@/lib/api";
import QaAnswerForm, { QaAnswerList } from "@/components/QaThread";

export default function QuestionDetailClient({ id }) {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setErr(null);
    try {
      const q = await getQaQuestion(id);
      setData(q);
    } catch {
      setErr("Question introuvable ou service indisponible.");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-sm text-muted">
        Chargement…
      </div>
    );
  }
  if (err || !data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="font-body text-sm text-muted">{err}</p>
        <Link href="/questions" className="mt-4 inline-block font-ui text-sm text-wine underline">
          Retour aux questions
        </Link>
      </div>
    );
  }

  const answers = data.answers || [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/questions"
        className="font-ui text-xs uppercase tracking-wide text-muted hover:text-ink"
      >
        ← Questions &amp; réponses
      </Link>
      <article className="mt-6 rounded-sm border border-ink/12 bg-card px-5 py-8 shadow-card sm:px-8">
        <h1 className="font-display text-3xl text-ink">{data.title}</h1>
        <p className="mt-2 font-ui text-xs text-muted">
          {data.asker_name} · {formatPostDate(data.created_at)}
        </p>
        {data.body ? (
          <p className="mt-6 whitespace-pre-wrap font-body text-base leading-relaxed text-ink/90">
            {data.body}
          </p>
        ) : null}
      </article>

      <section className="mt-10">
        <h2 className="font-ui text-[11px] uppercase tracking-[0.2em] text-muted">
          Réponses
        </h2>
        <div className="mt-4">
          <QaAnswerList answers={answers} />
        </div>
        <QaAnswerForm questionId={id} onPosted={load} />
      </section>
    </div>
  );
}
