"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="fr">
      <body className="bg-[#FDFAF4] px-6 py-16 text-[#1C1209]">
        <div className="mx-auto max-w-lg">
          <h1 className="text-2xl font-semibold">Une erreur est survenue</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#8C7B6B]">
            Nous n’avons pas pu afficher cette page. Vous pouvez réessayer, ou
            revenir plus tard.
          </p>
          {process.env.NODE_ENV === "development" && error?.digest ? (
            <p className="mt-4 font-mono text-xs text-[#8C7B6B]">{error.digest}</p>
          ) : null}
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 rounded-sm border border-[#B8860B]/45 bg-[#B8860B]/10 px-4 py-2 text-sm"
          >
            Réessayer
          </button>
        </div>
      </body>
    </html>
  );
}
