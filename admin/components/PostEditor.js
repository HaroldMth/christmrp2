"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import LinkExt from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import slugify from "slugify";
import {
  createPost,
  fetchAllAdminPosts,
  publicListCategories,
  publicListTags,
  updatePost,
  uploadImage,
} from "@/lib/api";

function extractCreatedId(res) {
  const p = res?.post || res?.data || res;
  return p?.id || res?.id || null;
}

function idsFromRelations(post) {
  const catIds = (post?.categories || [])
    .map((c) => (typeof c === "string" ? c : c?.id))
    .filter(Boolean);
  const tagIds = (post?.tags || [])
    .map((t) => (typeof t === "string" ? t : t?.id))
    .filter(Boolean);
  return { catIds, tagIds };
}

export default function PostEditor({ mode, postId }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [excerpt, setExcerpt] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [readTime, setReadTime] = useState(5);
  const [published, setPublished] = useState(false);
  const [categoryIds, setCategoryIds] = useState([]);
  const [tagIds, setTagIds] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loadingMeta, setLoadingMeta] = useState(true);
  const [loadingPost, setLoadingPost] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      LinkExt.configure({ openOnClick: false, autolink: true }),
      Placeholder.configure({
        placeholder: "Rédigez votre article…",
      }),
      Image,
    ],
    content: "<p></p>",
    editorProps: {
      attributes: {
        class:
          "focus:outline-none min-h-[360px] max-w-none px-1 py-2 text-sm leading-relaxed text-white/90",
      },
    },
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoadingMeta(true);
        const [c, t] = await Promise.all([publicListCategories(), publicListTags()]);
        if (!cancelled) {
          setCategories(c);
          setTags(t);
        }
      } catch {
        if (!cancelled) setError("Impossible de charger catégories / étiquettes.");
      } finally {
        if (!cancelled) setLoadingMeta(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (mode !== "edit" || !postId) return;
    let cancelled = false;
    (async () => {
      try {
        setLoadingPost(true);
        const all = await fetchAllAdminPosts();
        const post = all.find((p) => p.id === postId);
        if (!post) {
          if (!cancelled) setError("Article introuvable.");
          return;
        }
        if (!cancelled) {
          setTitle(post.title || "");
          setSlug(post.slug || "");
          setSlugTouched(true);
          setExcerpt(post.excerpt || "");
          setCoverImage(post.cover_image || "");
          setReadTime(Number(post.read_time || 5));
          setPublished(Boolean(post.published));
          const rel = idsFromRelations(post);
          setCategoryIds(rel.catIds);
          setTagIds(rel.tagIds);
          editor?.commands.setContent(post.content || "<p></p>");
        }
      } catch {
        if (!cancelled) setError("Impossible de charger l’article.");
      } finally {
        if (!cancelled) setLoadingPost(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [mode, postId, editor]);

  useEffect(() => {
    if (slugTouched) return;
    const s = slugify(title || "article", { lower: true, strict: true });
    setSlug(s);
  }, [title, slugTouched]);

  const toggleId = useCallback((id, setter) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const buildPayload = useCallback(
    (wantPublished) => {
      const html = editor?.getHTML() || "";
      return {
        title: title.trim(),
        slug: slug.trim(),
        content: html,
        excerpt: excerpt.trim() || undefined,
        cover_image: coverImage.trim() || undefined,
        published: Boolean(wantPublished),
        read_time: Number(readTime) || 0,
        categories: categoryIds,
        tags: tagIds,
      };
    },
    [title, slug, excerpt, coverImage, readTime, categoryIds, tagIds, editor]
  );

  async function onSave(wantPublished) {
    setError(null);
    if (!title.trim()) {
      setError("Le titre est obligatoire.");
      return;
    }
    if (!slug.trim()) {
      setError("Le slug est obligatoire.");
      return;
    }
    setSaving(true);
    try {
      const payload = buildPayload(wantPublished);
      if (mode === "create") {
        const res = await createPost(payload);
        const id = extractCreatedId(res);
        if (!id) throw new Error("Réponse serveur inattendue (pas d’id).");
        router.replace(`/admin/posts/${id}/edit`);
        return;
      }
      await updatePost(postId, payload);
      router.refresh?.();
    } catch (e) {
      setError(e?.message || "Enregistrement impossible.");
    } finally {
      setSaving(false);
    }
  }

  async function onPickCover(file) {
    if (!file) return;
    setError(null);
    try {
      const res = await uploadImage(file);
      const url = res?.url;
      if (!url) throw new Error("Réponse d’upload invalide.");
      setCoverImage(url);
    } catch {
      setError("Échec de l’upload de l’image.");
    }
  }

  async function onPickInlineImage(file) {
    if (!file || !editor) return;
    try {
      const res = await uploadImage(file);
      const url = res?.url;
      if (!url) return;
      editor.chain().focus().setImage({ src: url }).run();
    } catch {
      setError("Échec de l’insertion d’image.");
    }
  }

  const busy = useMemo(
    () => saving || loadingMeta || loadingPost,
    [saving, loadingMeta, loadingPost]
  );

  if (!editor) {
    return (
      <div className="text-sm text-white/60">Initialisation de l’éditeur…</div>
    );
  }

  if (loadingMeta || (mode === "edit" && loadingPost)) {
    return (
      <div className="text-sm text-white/60">Chargement de l’article…</div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-white">
            {mode === "create" ? "Nouvel article" : "Modifier l’article"}
          </h1>
          <p className="mt-1 text-sm text-white/55">
            Rédaction, médias, publication.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => onSave(false)}
            className="rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-sm text-white hover:bg-white/10 disabled:opacity-50"
          >
            Enregistrer brouillon
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => onSave(true)}
            className="rounded-sm border border-[#B8860B]/45 bg-[#B8860B]/15 px-3 py-2 text-sm text-white hover:bg-[#B8860B]/25 disabled:opacity-50"
          >
            {published ? "Mettre à jour" : "Publier"}
          </button>
          <Link
            href="/admin/posts"
            className="rounded-sm border border-white/10 px-3 py-2 text-sm text-white/80 hover:bg-white/5"
          >
            Retour
          </Link>
        </div>
      </div>

      {error ? (
        <div className="rounded-sm border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-100">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <label className="block">
            <span className="text-xs uppercase tracking-wide text-white/45">
              Titre
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-2 w-full rounded-sm border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-[#B8860B]/45"
            />
          </label>

          <label className="block">
            <span className="text-xs uppercase tracking-wide text-white/45">
              Slug
            </span>
            <input
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              className="mt-2 w-full rounded-sm border border-white/10 bg-slate-950 px-3 py-2 font-mono text-sm text-white outline-none focus:border-[#B8860B]/45"
            />
          </label>

          <label className="block">
            <span className="text-xs uppercase tracking-wide text-white/45">
              Extrait
            </span>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="mt-2 min-h-[90px] w-full rounded-sm border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-[#B8860B]/45"
            />
          </label>

          <div className="rounded-sm border border-white/10 bg-slate-950">
            <div className="flex flex-wrap gap-2 border-b border-white/10 p-2">
              <ToolbarButton
                label="Gras"
                onClick={() => editor.chain().focus().toggleBold().run()}
                active={editor.isActive("bold")}
              />
              <ToolbarButton
                label="Italique"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                active={editor.isActive("italic")}
              />
              <ToolbarButton
                label="Souligné"
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                active={editor.isActive("underline")}
              />
              <ToolbarButton
                label="H2"
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                active={editor.isActive("heading", { level: 2 })}
              />
              <ToolbarButton
                label="Liste"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                active={editor.isActive("bulletList")}
              />
              <ToolbarButton
                label="Lien"
                onClick={() => {
                  const prev = editor.getAttributes("link").href;
                  const href = window.prompt("URL du lien", prev || "https://");
                  if (!href) return;
                  editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
                }}
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-white/10 px-2 py-1 text-xs text-white/80 hover:bg-white/5">
                Image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onPickInlineImage(e.target.files?.[0])}
                />
              </label>
            </div>
            <EditorContent editor={editor} />
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-sm border border-white/10 bg-slate-950 p-4">
            <p className="text-xs uppercase tracking-wide text-white/45">
              Image de couverture
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <input
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://…"
                className="w-full rounded-sm border border-white/10 bg-slate-900 px-3 py-2 font-mono text-xs text-white outline-none focus:border-[#B8860B]/45"
              />
              <label className="inline-flex cursor-pointer items-center justify-center rounded-sm border border-white/10 bg-white/5 px-3 py-2 text-sm text-white hover:bg-white/10">
                Téléverser
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onPickCover(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          <div className="rounded-sm border border-white/10 bg-slate-950 p-4">
            <label className="block">
              <span className="text-xs uppercase tracking-wide text-white/45">
                Temps de lecture (minutes)
              </span>
              <input
                type="number"
                min={1}
                value={readTime}
                onChange={(e) => setReadTime(Number(e.target.value))}
                className="mt-2 w-full rounded-sm border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-[#B8860B]/45"
              />
            </label>
            <label className="mt-4 flex items-center gap-2 text-sm text-white/80">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              Publié
            </label>
          </div>

          <div className="rounded-sm border border-white/10 bg-slate-950 p-4">
            <p className="text-xs uppercase tracking-wide text-white/45">
              Catégories
            </p>
            <div className="mt-3 max-h-44 space-y-2 overflow-auto pr-1 text-sm text-white/80">
              {categories.map((c) => (
                <label key={c.id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={categoryIds.includes(c.id)}
                    onChange={() => toggleId(c.id, setCategoryIds)}
                  />
                  {c.name}
                </label>
              ))}
              {!categories.length ? (
                <p className="text-xs text-white/45">Aucune catégorie.</p>
              ) : null}
            </div>
          </div>

          <div className="rounded-sm border border-white/10 bg-slate-950 p-4">
            <p className="text-xs uppercase tracking-wide text-white/45">
              Étiquettes
            </p>
            <div className="mt-3 max-h-44 space-y-2 overflow-auto pr-1 text-sm text-white/80">
              {tags.map((t) => (
                <label key={t.id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={tagIds.includes(t.id)}
                    onChange={() => toggleId(t.id, setTagIds)}
                  />
                  {t.name}
                </label>
              ))}
              {!tags.length ? (
                <p className="text-xs text-white/45">Aucune étiquette.</p>
              ) : null}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ToolbarButton({ label, onClick, active }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-sm border px-2 py-1 text-xs ${
        active
          ? "border-[#B8860B]/45 bg-[#B8860B]/15 text-white"
          : "border-white/10 bg-slate-900 text-white/75 hover:bg-white/5"
      }`}
    >
      {label}
    </button>
  );
}
