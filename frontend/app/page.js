import Link from "next/link";
import GoldDivider from "@/components/GoldDivider";
import NewsletterSignup from "@/components/NewsletterSignup";
import PostCard, { PostCardSkeleton } from "@/components/PostCard";
import { getPosts } from "@/lib/api";

export default async function HomePage() {
  let featured = [];
  let failed = false;
  try {
    const { posts } = await getPosts({ page: 1, limit: 3 });
    featured = posts || [];
  } catch {
    failed = true;
  }

  return (
    <div>
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="hero-grain absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="font-ui text-xs uppercase tracking-[0.28em] text-muted">
            Évangélisation &amp; méditation
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">
            La Parole de Dieu pour chaque cœur
          </h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted sm:text-lg">
            Des articles pour nourrir la foi, comprendre l’Écriture et marcher
            avec douceur dans la grâce du Seigneur.
          </p>
          <div className="mt-8">
            <Link
              href="/articles"
              className="inline-flex items-center justify-center rounded-sm border border-gold/45 bg-gold/10 px-5 py-2.5 font-ui text-sm text-ink transition hover:-translate-y-0.5 hover:bg-gold/15"
            >
              Lire les articles
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl text-ink">Derniers articles</h2>
            <p className="mt-2 font-body text-sm text-muted">
              Trois textes récents pour commencer.
            </p>
          </div>
          <Link
            href="/articles"
            className="hidden font-ui text-sm text-ink/80 underline decoration-gold/50 underline-offset-4 hover:text-ink sm:inline"
          >
            Tout voir
          </Link>
        </div>

        <GoldDivider className="my-10" />

        {failed ? (
          <p className="rounded-sm border border-ink/10 bg-card p-4 font-body text-sm text-muted">
            Le service est momentanément indisponible. Vérifiez que l’API est
            démarrée sur{" "}
            <span className="font-ui text-ink/80">localhost:4000</span>, puis
            rechargez la page.
          </p>
        ) : featured.length ? (
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((p) => (
              <PostCard key={p.id || p.slug} post={p} />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            <PostCardSkeleton />
            <PostCardSkeleton />
            <PostCardSkeleton />
          </div>
        )}
      </section>

      <section className="border-t border-ink/10 bg-card/35">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-start">
            <div>
              <h2 className="font-display text-3xl text-ink">À propos</h2>
              <GoldDivider className="my-8" />
              <p className="font-body text-base leading-relaxed text-ink/90">
                Christ Ma Réponse est une plateforme chrétienne dédiée à
                l’évangélisation, au partage de la Parole de Dieu et à
                l’accompagnement spirituel.
              </p>
            </div>
            <div className="rounded-sm border border-ink/10 bg-parchment p-6 shadow-warm">
              <h3 className="font-display text-xl text-ink">Lettre d’information</h3>
              <p className="mt-2 font-body text-sm text-muted">
                Recevez une note douce lorsque de nouveaux articles paraissent.
              </p>
              <NewsletterSignup />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
