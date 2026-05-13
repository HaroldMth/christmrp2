"use client";

import { useEffect, useState } from "react";
import {
  createCategory,
  deleteCategory,
  publicListCategories,
} from "@/lib/api";

export default function AdminCategoriesPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setError(null);
    setLoading(true);
    try {
      const list = await publicListCategories();
      setItems(list);
    } catch {
      setError("Impossible de charger les catégories.");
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
      await createCategory(name.trim());
      setName("");
      await load();
    } catch {
      setError("Création impossible.");
    }
  }

  async function onDelete(id) {
    if (!window.confirm("Supprimer cette catégorie ?")) return;
    try {
      await deleteCategory(id);
      await load();
    } catch {
      setError("Suppression impossible.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Catégories</h1>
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
            Nouvelle catégorie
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
              items.map((c) => (
                <tr key={c.id} className="hover:bg-white/5">
                  <td className="px-4 py-3 font-medium text-white">{c.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-white/60">
                    {c.slug}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(c.id)}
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
                  Aucune catégorie.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
