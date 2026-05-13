import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-display text-4xl text-ink">Page introuvable</h1>
      <p className="mt-3 font-body text-sm text-muted">
        Le lien est peut-être incomplet, ou l’article a été déplacé.
      </p>
      <Link
        href="/articles"
        className="mt-8 inline-block font-ui text-sm text-ink/80 underline decoration-gold/50 underline-offset-4"
      >
        Retour aux articles
      </Link>
    </div>
  );
}
