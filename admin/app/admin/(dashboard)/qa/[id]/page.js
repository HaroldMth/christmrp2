"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  fetchQaQuestionDetail,
  postQaStaffAnswer,
} from "@/lib/api";

function fmt(d) {
  if (!d) return "—";
  const x = new Date(d);
  if (Number.isNaN(x.getTime())) return "—";
  return x.toLocaleString("fr-FR");
}

export default function AdminQaDetailPage({ params }) {
  const { id } = params;
  const [data, setData] = useState(null);
  const [body, setBody] = useState("");
  const [err, setErr] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setErr(null);
    try {
      const q = await fetchQaQuestionDetail(id);
      setData(q);
    } catch {
      setErr("Question introuvable.");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function onSubmit(e) {
    e.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    setErr(null);
    try {
      await postQaStaffAnswer(id, body.trim());
      setBody("");
      await load();
    } catch {
      setErr("Publication impossible (session ou droits).");
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-white/55">Chargement…</p>;
  }
  if (!data) {
    return (
      <div>
        <p className="text-sm text-red-200">{err}</p>
        <Link href="/admin/qa" className="mt-4 inline-block text-[#B8860B]">
          Retour
        </Link>
      </div>
    );
  }

  const answers = data.answers || [];

  return (
    <div className="max-w-3xl space-y-8">
      <Link href="/admin/qa" className="text-sm text-white/55 hover:text-white">
        ← Liste Q&R
      </Link>
      <div>
        <h1 className="text-2xl font-semibold text-white">{data.title}</h1>
        <p className="mt-1 text-sm text-white/50">
          {data.asker_name} · {fmt(data.created_at)}
        </p>
        {data.body ? (
          <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-white/80">
            {data.body}
          </p>
        ) : null}
      </div>

      <section>
        <h2 className="text-xs uppercase tracking-wide text-white/45">
          Réponses
        </h2>
        <ul className="mt-3 space-y-3">
          {answers.length ? (
            answers.map((a) => (
              <li
                key={a.id}
                className={`rounded-sm border px-4 py-3 text-sm ${
                  a.is_staff
                    ? "border-[#B8860B]/40 bg-[#B8860B]/10"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <div className="flex justify-between gap-2 text-white/90">
                  <span>
                    {a.author_name}
                    {a.is_staff ? (
                      <span className="ml-2 text-xs text-emerald-200">
                        (équipe)
                      </span>
                    ) : null}
                  </span>
                  <span className="text-xs text-white/45">{fmt(a.created_at)}</span>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-white/75">{a.body}</p>
              </li>
            ))
          ) : (
            <li className="text-sm text-white/45">Aucune réponse.</li>
          )}
        </ul>
      </section>

      <form onSubmit={onSubmit} className="space-y-3 rounded-sm border border-white/10 bg-slate-900 p-4">
        <h2 className="text-sm font-medium text-white">Réponse officielle</h2>
        <p className="text-xs text-white/45">
          Publiée avec le libellé équipe (voir STAFF_AUTHOR_LABEL côté serveur).
        </p>
        <textarea
          required
          rows={5}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full rounded-sm border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-[#B8860B]/45"
          placeholder="Votre réponse…"
        />
        {err ? <p className="text-sm text-red-200">{err}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="rounded-sm border border-[#B8860B]/45 bg-[#B8860B]/15 px-4 py-2 text-sm text-white hover:bg-[#B8860B]/25 disabled:opacity-50"
        >
          {busy ? "Envoi…" : "Publier en tant qu’équipe"}
        </button>
      </form>
    </div>
  );
}
