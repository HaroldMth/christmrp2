"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchQaQuestionsList } from "@/lib/api";

function fmt(d) {
  if (!d) return "—";
  const x = new Date(d);
  if (Number.isNaN(x.getTime())) return "—";
  return x.toLocaleDateString("fr-FR");
}

export default function AdminQaListPage() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const list = await fetchQaQuestionsList();
        setRows(Array.isArray(list) ? list : []);
      } catch {
        setErr("Impossible de charger les questions.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Questions &amp; réponses</h1>
        <p className="mt-1 text-sm text-white/55">
          Ouvrez une question pour publier une réponse officielle (badge équipe).
        </p>
      </div>
      {err ? (
        <p className="text-sm text-red-200">{err}</p>
      ) : null}
      <div className="overflow-x-auto rounded-sm border border-white/10">
        <table className="min-w-full divide-y divide-white/10 text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-white/45">
            <tr>
              <th className="px-4 py-3">Sujet</th>
              <th className="px-4 py-3">Auteur</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-white/85">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-white/50">
                  Chargement…
                </td>
              </tr>
            ) : rows.length ? (
              rows.map((q) => (
                <tr key={q.id} className="hover:bg-white/5">
                  <td className="px-4 py-3 font-medium text-white">{q.title}</td>
                  <td className="px-4 py-3">{q.asker_name}</td>
                  <td className="px-4 py-3 text-white/60">{fmt(q.created_at)}</td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/qa/${q.id}`}
                      className="text-[#B8860B] hover:underline"
                    >
                      Répondre
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-white/50">
                  Aucune question.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
