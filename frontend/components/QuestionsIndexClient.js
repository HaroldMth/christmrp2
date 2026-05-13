"use client";

import AskQuestionForm from "@/components/AskQuestionForm";
import Link from "next/link";
import { formatPostDate } from "@/lib/api";

export default function QuestionsIndexClient({ initialQuestions }) {
  const questions = initialQuestions || [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl text-ink">Questions &amp; réponses</h1>
        <p className="mt-3 font-body text-sm leading-relaxed text-muted">
          Posez une question spirituelle ou pratique. Tout le monde peut proposer
          une réponse ; lorsque l’équipe répond, sa réponse est mise en avant.
        </p>
      </header>

      <div className="mt-10 space-y-10">
        <AskQuestionForm />
        <section>
          <h2 className="font-ui text-[11px] uppercase tracking-[0.2em] text-muted">
            Fil des questions
          </h2>
          <p className="mt-1 font-body text-xs text-muted">
            Les sujets déjà abordés par l’équipe apparaissent en premier.
          </p>
          <ul className="mt-6 divide-y divide-ink/10 rounded-sm border border-ink/10 bg-card">
            {questions.length ? (
              questions.map((q) => (
                <li key={q.id}>
                  <Link
                    href={`/questions/${q.id}`}
                    className="block px-4 py-4 transition hover:bg-parchment/60"
                  >
                    <span className="font-display text-lg text-ink hover:text-wine">
                      {q.title}
                    </span>
                    <span className="mt-1 block font-ui text-xs text-muted">
                      {q.asker_name} · {formatPostDate(q.created_at)}
                    </span>
                  </Link>
                </li>
              ))
            ) : (
              <li className="px-4 py-8 text-center font-body text-sm text-muted">
                Aucune question pour le moment.
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
