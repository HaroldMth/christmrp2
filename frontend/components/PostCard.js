import Link from "next/link";
import { formatPostDate } from "@/lib/api";

function badgeFor(post) {
  const c = post?.categories?.[0];
  if (!c) return null;
  if (typeof c === "string") return { label: c, slug: null };
  return { label: c.name || c.slug, slug: c.slug };
}

export default function PostCard({ post }) {
  const badge = badgeFor(post);
  const href = `/articles/${encodeURIComponent(post.slug)}`;
  const date = post.published_at || post.created_at;

  return (
    <article className="group rounded-sm border border-ink/10 bg-card shadow-card transition-transform duration-200 hover:-translate-y-0.5">
      <Link href={href} className="block no-underline">
        <div className="relative aspect-[16/10] overflow-hidden rounded-t-sm border-b border-ink/10">
          {post.cover_image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.cover_image}
              alt=""
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-card via-parchment to-card">
              <span className="font-display text-lg text-gold/70">CMR</span>
            </div>
          )}
          {badge?.label ? (
            <span className="absolute left-3 top-3 rounded-sm bg-wine px-2 py-1 font-ui text-[11px] uppercase tracking-wide text-parchment">
              {badge.label}
            </span>
          ) : null}
        </div>

        <div className="p-5">
          <h3 className="font-display text-xl leading-snug text-ink transition-colors group-hover:text-wine">
            <span className="relative">
              {post.title}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold/70 transition-all duration-300 group-hover:w-full" />
            </span>
          </h3>
          {post.excerpt ? (
            <p className="mt-3 line-clamp-3 font-body text-sm leading-relaxed text-muted">
              {post.excerpt}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-ui text-xs text-muted">
            <span>{formatPostDate(date)}</span>
            {post.read_time ? (
              <span>{post.read_time} min de lecture</span>
            ) : null}
          </div>
        </div>
      </Link>
    </article>
  );
}

export function PostCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-sm border border-ink/10 bg-card shadow-card">
      <div className="aspect-[16/10] animate-pulse bg-ink/5" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-3/4 animate-pulse rounded-sm bg-ink/5" />
        <div className="h-3 w-full animate-pulse rounded-sm bg-ink/5" />
        <div className="h-3 w-11/12 animate-pulse rounded-sm bg-ink/5" />
        <div className="h-3 w-1/3 animate-pulse rounded-sm bg-ink/5" />
      </div>
    </div>
  );
}
