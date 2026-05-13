import Link from "next/link";
import GoldDivider from "./GoldDivider";

const verse =
  "« Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. » — Psaume 119:105";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink/10 bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <GoldDivider className="my-8" />
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <p className="font-display text-xl text-ink">Christ Ma Réponse</p>
            <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-muted">
              Une voix douce pour méditer la Parole, partager l’Évangile et
              marcher avec foi au quotidien.
            </p>
          </div>
          <div className="sm:justify-self-end">
            <p className="font-ui text-xs uppercase tracking-[0.22em] text-muted">
              Navigation
            </p>
            <div className="mt-4 flex flex-col gap-2 font-ui text-sm">
              <Link className="text-ink/85 hover:text-ink" href="/articles">
                Articles
              </Link>
              <Link className="text-ink/85 hover:text-ink" href="/questions">
                Questions &amp; réponses
              </Link>
              <Link className="text-ink/85 hover:text-ink" href="/a-propos">
                À propos
              </Link>
              <Link className="text-ink/85 hover:text-ink" href="/contact">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center font-body text-sm italic leading-relaxed text-muted">
          {verse}
        </p>
        <p className="mt-8 text-center font-ui text-xs text-muted/80">
          © {new Date().getFullYear()} Christ Ma Réponse
        </p>
      </div>
    </footer>
  );
}
