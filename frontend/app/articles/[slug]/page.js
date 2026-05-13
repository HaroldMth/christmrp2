import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import CommentSection from "@/components/CommentSection";
import ShareButton from "@/components/ShareButton";
import {
  firstCategorySlug,
  formatPostDate,
  getPostBySlug,
  getPosts,
} from "@/lib/api";

export async function generateMetadata({ params }) {
  const slug = params?.slug;
  try {
    const post = await getPostBySlug(slug);
    if (!post) return { title: "Article introuvable" };
    const title = post.title || "Article";
    const description =
      post.excerpt || "Lecture spirituelle — Christ Ma Réponse";
    return {
      title,
      description,
      openGraph: {
        title,
        description,
        images: post.cover_image ? [{ url: post.cover_image }] : [],
      },
    };
  } catch {
    return { title: "Article" };
  }
}

export default async function ArticlePage({ params }) {
  const { slug } = params;
  let post = null;
  try {
    post = await getPostBySlug(slug);
  } catch {
    post = null;
  }
  if (!post) notFound();

  const catSlug = firstCategorySlug(post);
  let related = [];
  if (catSlug) {
    try {
      const { posts } = await getPosts({ category: catSlug, limit: 6 });
      related = (posts || []).filter((p) => p.slug !== post.slug).slice(0, 4);
    } catch {
      related = [];
    }
  }

  const date = post.published_at || post.created_at;
  const badge = post?.categories?.[0];
  const badgeLabel =
    typeof badge === "string" ? badge : badge?.name || badge?.slug;

  const h = headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const proto = h.get("x-forwarded-proto") || "http";
  const base = `${proto}://${host}`;
  const url = `${base}/articles/${encodeURIComponent(post.slug)}`;

  return (
    <div className="bg-parchment pb-16 pt-8 sm:pb-20 sm:pt-10">
      {/* Zone de lecture : seule la colonne centrale ressemble à une page imprimée */}
      <article className="mx-auto max-w-[42rem] px-4 sm:px-6">
        <div className="rounded-sm border border-ink/12 bg-card px-5 py-8 shadow-card sm:px-8 sm:py-10">
          <header className="border-b border-ink/8 pb-6">
            {badgeLabel ? (
              <p className="inline-flex rounded-sm bg-wine px-2 py-0.5 font-ui text-[10px] uppercase tracking-widest text-parchment">
                {badgeLabel}
              </p>
            ) : null}
            <h1 className="mt-4 font-display text-3xl leading-[1.15] text-ink sm:text-[2.35rem]">
              {post.title}
            </h1>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-ui text-[11px] uppercase tracking-wide text-muted">
              <span>{formatPostDate(date)}</span>
              {post.read_time ? (
                <span>{post.read_time} min de lecture</span>
              ) : null}
            </div>
          </header>

          {post.cover_image ? (
            <figure className="mt-8 overflow-hidden rounded-sm border border-ink/8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.cover_image}
                alt=""
                className="w-full object-cover"
              />
            </figure>
          ) : null}

          <div
            className="article-body prose prose-cmr mt-8 max-w-none border-t border-transparent pt-2 font-body text-ink prose-headings:font-display prose-headings:text-ink"
            dangerouslySetInnerHTML={{ __html: post.content || "" }}
          />
        </div>

        {/* Hors « feuille » : actions et suite du site */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5 font-ui text-sm">
          <Link
            href="/articles"
            className="text-muted decoration-gold/40 underline-offset-4 hover:text-ink hover:underline"
          >
            ← Articles
          </Link>
          <ShareButton postId={post.id} url={url} title={post.title} />
        </div>

        {related.length ? (
          <section className="mt-10 border-t border-ink/10 pt-8">
            <h2 className="font-ui text-[11px] uppercase tracking-[0.2em] text-muted">
              À lire aussi
            </h2>
            <ul className="mt-3 space-y-2">
              {related.map((p) => (
                <li key={p.id || p.slug}>
                  <Link
                    href={`/articles/${p.slug}`}
                    className="font-display text-base text-ink/90 decoration-gold/35 underline-offset-2 hover:text-wine hover:underline"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <CommentSection postId={post.id} />
      </article>
    </div>
  );
}
