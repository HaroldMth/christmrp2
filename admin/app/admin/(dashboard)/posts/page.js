"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { deletePost, fetchAllAdminPosts } from "@/lib/api";

function formatDate(v) {
  if (!v) return "—";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("fr-FR");
}

export default function AdminPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setError(null);
    setLoading(true);
    try {
      const list = await fetchAllAdminPosts();
      setPosts(list);
    } catch {
      setError("Impossible de charger les articles.");
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onDelete(id) {
    if (!window.confirm("Supprimer cet article ?")) return;
    try {
      await deletePost(id);
      await load();
    } catch {
      setError("Suppression impossible.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Articles</h1>
          <p className="mt-1 text-sm text-white/55">
            Brouillons et publications.
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="rounded-sm border border-[#B8860B]/45 bg-[#B8860B]/15 px-4 py-2 text-sm text-white hover:bg-[#B8860B]/25"
        >
          Nouveau article
        </Link>
      </div>

      {error ? (
        <div className="rounded-sm border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-100">
          {error}
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-sm border border-white/10">
        <table className="min-w-full divide-y divide-white/10 text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-white/45">
            <tr>
              <th className="px-4 py-3 font-medium">Titre</th>
              <th className="px-4 py-3 font-medium">Statut</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-white/85">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-white/50">
                  Chargement…
                </td>
              </tr>
            ) : posts.length ? (
              posts.map((p) => (
                <tr key={p.id} className="hover:bg-white/5">
                  <td className="px-4 py-3 font-medium text-white">{p.title}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-sm px-2 py-1 text-xs ${
                        p.published
                          ? "bg-emerald-500/15 text-emerald-200"
                          : "bg-white/10 text-white/70"
                      }`}
                    >
                      {p.published ? "Publié" : "Brouillon"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white/60">
                    {formatDate(p.published_at || p.created_at)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/posts/${p.id}/edit`}
                      className="mr-3 text-[#B8860B] hover:underline"
                    >
                      Modifier
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(p.id)}
                      className="text-red-200/90 hover:underline"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-white/50">
                  Aucun article.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
