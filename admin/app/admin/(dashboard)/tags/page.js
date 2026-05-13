"use client";

import { useEffect, useState } from "react";
import { createTag, deleteTag, publicListTags } from "@/lib/api";

export default function AdminTagsPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setError(null);
    setLoading(true);
    try {
      const list = await publicListTags();
      setItems(list);
    } catch {
      setError("Impossible de charger les étiquettes.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await createTag(name.trim());
      setName("");
      await load();
    } catch {
      setError("Création impossible.");
    }
  }

  async function onDelete(id) {
    if (!window.confirm("Supprimer cette étiquette ?")) return;
    try {
      await deleteTag(id);
      await load();
    } catch {
      setError("Suppression impossible.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Étiquettes</h1>
        <p className="mt-1 text-sm text-white/55">Créer et supprimer.</p>
      </div>

      {error ? (
        <div className="rounded-sm border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-100">
          {error}
        </div>
      ) : null}

      <form
        onSubmit={onCreate}
        className="flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end"
      >
        <label className="block flex-1">
          <span className="text-xs uppercase tracking-wide text-white/45">
            Nouvelle étiquette
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-sm border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-[#B8860B]/45"
            placeholder="Nom"
          />
        </label>
        <button
          type="submit"
          className="rounded-sm border border-[#B8860B]/45 bg-[#B8860B]/15 px-4 py-2 text-sm text-white hover:bg-[#B8860B]/25"
        >
          Ajouter
        </button>
      </form>

      <div className="overflow-x-auto rounded-sm border border-white/10">
        <table className="min-w-full divide-y divide-white/10 text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-white/45">
            <tr>
              <th className="px-4 py-3 font-medium">Nom</th>
              <th className="px-4 py-3 font-medium">Slug</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-white/85">
            {loading ? (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-center text-white/50">
                  Chargement…
                </td>
              </tr>
            ) : items.length ? (
              items.map((t) => (
                <tr key={t.id} className="hover:bg-white/5">
                  <td className="px-4 py-3 font-medium text-white">{t.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-white/60">
                    {t.slug}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(t.id)}
                      className="text-red-200/90 hover:underline"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-center text-white/50">
                  Aucune étiquette.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
