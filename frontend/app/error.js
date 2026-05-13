"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl text-ink">Oups</h1>
      <p className="mt-3 font-body text-sm leading-relaxed text-muted">
        Quelque chose s’est mal passé. Si le problème persiste, vérifiez la
        connexion au serveur.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-sm border border-gold/45 bg-gold/10 px-4 py-2 font-ui text-sm text-ink hover:bg-gold/15"
        >
          Réessayer
        </button>
        <Link
          href="/"
          className="rounded-sm border border-ink/15 bg-card px-4 py-2 font-ui text-sm text-ink hover:border-gold/45"
        >
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}
