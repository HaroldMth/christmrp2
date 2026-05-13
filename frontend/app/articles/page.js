import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getCategories, getPosts, getTags } from "@/lib/api";

function buildQuery(base) {
  const q = new URLSearchParams();
  Object.entries(base).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    q.set(k, String(v));
  });
  const s = q.toString();
  return s ? `?${s}` : "";
}

export default async function ArticlesPage({ searchParams }) {
  const page = Math.max(1, Number(searchParams?.page) || 1);
  const limit = 9;
  const category = searchParams?.category || "";
  const tag = searchParams?.tag || "";
  const search = searchParams?.search || "";

  let posts = [];
  let pagination = { page: 1, limit, total: 0, totalPages: 1 };
  let categories = [];
  let tags = [];
  let failed = false;

  try {
    const [pRes, cRes, tRes] = await Promise.all([
      getPosts({ page, limit, category, tag, search }),
      getCategories(),
      getTags(),
    ]);
    posts = pRes.posts || [];
    pagination = pRes.pagination || pagination;
    categories = cRes || [];
    tags = tRes || [];
  } catch {
    failed = true;
  }

  const qBase = { category, tag, search };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="font-display text-4xl text-ink">Articles</h1>
        <p className="mt-3 font-body text-sm leading-relaxed text-muted">
          Parcourez les textes publiés, filtrez par thème, et laissez-vous
          conduire par la Parole.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <form
            method="GET"
            action="/articles"
            className="rounded-sm border border-ink/10 bg-card p-4 shadow-warm"
          >
            <input type="hidden" name="category" value={category} />
            <input type="hidden" name="tag" value={tag} />
            <label className="block">
              <span className="font-ui text-xs uppercase tracking-wide text-muted">
                Recherche
              </span>
              <input
                name="search"
                defaultValue={search}
                placeholder="Mot-clé…"
                className="mt-2 w-full rounded-sm border border-ink/15 bg-parchment px-3 py-2 font-body text-sm text-ink outline-none focus:border-gold/60"
              />
            </label>
            <button
              type="submit"
              className="mt-3 w-full rounded-sm border border-gold/40 bg-gold/10 px-3 py-2 font-ui text-sm text-ink hover:bg-gold/15"
            >
              Filtrer
            </button>
          </form>

          <div className="rounded-sm border border-ink/10 bg-card p-4 shadow-warm">
            <p className="font-ui text-xs uppercase tracking-wide text-muted">
              Catégories
            </p>
            <div className="mt-3 flex flex-col gap-2 font-ui text-sm">
              <Link
                className={`text-ink/85 hover:text-ink ${!category ? "text-wine" : ""}`}
                href={`/articles${buildQuery({ ...qBase, category: "" })}`}
              >
                Toutes
              </Link>
              {categories.map((c) => {
                const slug = c.slug;
                const active = category === slug;
                return (
                  <Link
                    key={c.id || slug}
                    className={`text-ink/85 hover:text-ink ${active ? "text-wine" : ""}`}
                    href={`/articles${buildQuery({ ...qBase, category: slug })}`}
                  >
                    {c.name}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-sm border border-ink/10 bg-card p-4 shadow-warm">
            <p className="font-ui text-xs uppercase tracking-wide text-muted">
              Étiquettes
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((t) => {
                const slug = t.slug;
                const active = tag === slug;
                return (
                  <Link
                    key={t.id || slug}
                    href={`/articles${buildQuery({ ...qBase, tag: slug })}`}
                    className={`rounded-sm border px-2 py-1 font-ui text-xs ${
                      active
                        ? "border-wine/40 bg-wine/10 text-wine"
                        : "border-ink/10 bg-parchment text-ink/80 hover:border-gold/40"
                    }`}
                  >
                    {t.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>

        <section>
          {failed ? (
            <p className="rounded-sm border border-ink/10 bg-card p-4 font-body text-sm text-muted">
              Impossible de joindre l’API pour le moment. Vérifiez que le
              serveur tourne sur{" "}
              <span className="font-ui text-ink/80">localhost:4000</span>.
            </p>
          ) : posts.length === 0 ? (
            <p className="font-body text-sm text-muted">
              Aucun article ne correspond à ces filtres.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {posts.map((p) => (
                <PostCard key={p.id || p.slug} post={p} />
              ))}
            </div>
          )}

          {!failed && pagination.totalPages > 1 ? (
            <nav
              className="mt-10 flex items-center justify-between gap-4 border-t border-ink/10 pt-8 font-ui text-sm"
              aria-label="Pagination"
            >
              <Link
                className={`rounded-sm border border-ink/10 bg-card px-3 py-2 ${
                  page <= 1 ? "pointer-events-none opacity-40" : "hover:border-gold/45"
                }`}
                href={`/articles${buildQuery({ ...qBase, page: page - 1 })}`}
                aria-disabled={page <= 1}
              >
                Précédent
              </Link>
              <span className="text-muted">
                Page {pagination.page} / {pagination.totalPages}
              </span>
              <Link
                className={`rounded-sm border border-ink/10 bg-card px-3 py-2 ${
                  page >= pagination.totalPages
                    ? "pointer-events-none opacity-40"
                    : "hover:border-gold/45"
                }`}
                href={`/articles${buildQuery({ ...qBase, page: page + 1 })}`}
              >
                Suivant
              </Link>
            </nav>
          ) : null}
        </section>
      </div>
    </div>
  );
}
