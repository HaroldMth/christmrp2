import Link from "next/link";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/articles", label: "Articles" },
  { href: "/questions", label: "Q&R" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="border-b border-ink/10 bg-parchment/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-ink no-underline"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/35 bg-card text-gold shadow-card">
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
              <path
                d="M12 3v18M8 6h8M8 18h8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="square"
              />
            </svg>
          </span>
          <span className="font-display text-lg tracking-tight sm:text-xl">
            Christ Ma Réponse
          </span>
        </Link>

        <nav className="hidden items-center gap-6 font-ui text-sm sm:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group text-ink/85 transition-colors hover:text-ink"
            >
              <span className="inline-block border-b border-transparent pb-0.5 transition-all group-hover:-translate-y-0.5 group-hover:border-gold/70">
                {l.label}
              </span>
            </Link>
          ))}
        </nav>

        <details className="relative sm:hidden">
          <summary className="cursor-pointer list-none rounded-sm border border-ink/10 bg-card px-3 py-2 font-ui text-sm text-ink">
            Menu
          </summary>
          <div className="absolute right-0 z-40 mt-2 w-52 rounded-sm border border-ink/10 bg-parchment p-2 shadow-warm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block rounded-sm px-3 py-2 font-ui text-sm text-ink hover:bg-card"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
