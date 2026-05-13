"use client";

import { useEffect, useState } from "react";
import {
  approveComment,
  deleteComment,
  listCommentsAdmin,
} from "@/lib/api";

function postTitle(c) {
  return c.post?.title || c.post_title || "—";
}

function formatDate(v) {
  if (!v) return "—";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("fr-FR");
}

export default function AdminCommentsPage() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setError(null);
    setLoading(true);
    try {
      const list = await listCommentsAdmin();
      setComments(list);
    } catch {
      setError("Impossible de charger les commentaires.");
      setComments([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const pending = comments.filter((c) => !c.approved);
  const approved = comments.filter((c) => c.approved);

  async function onApprove(id) {
    try {
      await approveComment(id);
      await load();
    } catch {
      setError("Approbation impossible.");
    }
  }

  async function onDelete(id) {
    if (!window.confirm("Supprimer ce commentaire ?")) return;
    try {
      await deleteComment(id);
      await load();
    } catch {
      setError("Suppression impossible.");
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Commentaires</h1>
        <p className="mt-1 text-sm text-white/55">
          Modération : en attente et approuvés.
        </p>
      </div>

      {error ? (
        <div className="rounded-sm border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-100">
          {error}
        </div>
      ) : null}

      <section className="space-y-4">
        <h2 className="text-lg font-medium text-white">En attente</h2>
        <CommentTable
          rows={pending}
          loading={loading}
          empty="Aucun commentaire en attente."
          onApprove={onApprove}
          onDelete={onDelete}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-medium text-white">Approuvés</h2>
        <CommentTable
          rows={approved}
          loading={loading}
          empty="Aucun commentaire approuvé."
          onApprove={onApprove}
          onDelete={onDelete}
          hideApprove
        />
      </section>
    </div>
  );
}

function CommentTable({ rows, loading, empty, onApprove, onDelete, hideApprove }) {
  if (loading) {
    return (
      <div className="rounded-sm border border-white/10 p-6 text-sm text-white/50">
        Chargement…
      </div>
    );
  }
  if (!rows.length) {
    return (
      <div className="rounded-sm border border-white/10 p-6 text-sm text-white/50">
        {empty}
      </div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-sm border border-white/10">
      <table className="min-w-full divide-y divide-white/10 text-left text-sm">
        <thead className="bg-white/5 text-xs uppercase tracking-wide text-white/45">
          <tr>
            <th className="px-4 py-3 font-medium">Article</th>
            <th className="px-4 py-3 font-medium">Auteur</th>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Message</th>
            <th className="px-4 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10 text-white/85">
          {rows.map((c) => (
            <tr key={c.id} className="align-top hover:bg-white/5">
              <td className="px-4 py-3 text-white">{postTitle(c)}</td>
              <td className="px-4 py-3">{c.name}</td>
              <td className="px-4 py-3 text-white/60">{formatDate(c.created_at)}</td>
              <td className="max-w-md px-4 py-3 text-white/75">
                <span className="line-clamp-3 whitespace-pre-wrap">{c.body}</span>
              </td>
              <td className="px-4 py-3 text-right">
                {!hideApprove ? (
                  <button
                    type="button"
                    onClick={() => onApprove(c.id)}
                    className="mr-3 text-emerald-200 hover:underline"
                  >
                    Approuver
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => onDelete(c.id)}
                  className="text-red-200/90 hover:underline"
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
