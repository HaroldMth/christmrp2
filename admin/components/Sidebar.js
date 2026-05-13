"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

const items = [
  { href: "/admin/posts", label: "Articles", icon: "posts" },
  { href: "/admin/qa", label: "Q&R", icon: "qa" },
  { href: "/admin/comments", label: "Commentaires", icon: "comments" },
  { href: "/admin/categories", label: "Catégories", icon: "cats" },
  { href: "/admin/tags", label: "Étiquettes", icon: "tags" },
];

function Icon({ name }) {
  if (name === "posts") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path
          d="M7 4h10v16H7zM9 8h6M9 12h6M9 16h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  if (name === "qa") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path
          d="M8 10h8M8 14h5M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  if (name === "comments") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path
          d="M6 5h12v10H9l-3 3V5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  if (name === "cats") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path
          d="M5 7h14v10H5zM8 10h8M8 14h5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path
        d="M6 6h6v6H6zM12 12h6v6h-6zM12 6h6v4h-6zM6 14h4v4H6z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-white/10 bg-slate-950">
      <div className="flex items-center gap-3 px-5 py-6">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#B8860B]/35 bg-slate-900 text-[#B8860B]">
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
        <div>
          <p className="text-sm font-semibold text-white">Christ Ma Réponse</p>
          <p className="text-xs text-white/50">Administration</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 pb-6">
        {items.map((it) => {
          const active =
            pathname === it.href || pathname.startsWith(`${it.href}/`);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`flex items-center gap-3 rounded-sm px-3 py-2 text-sm ${
                active
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-[#B8860B]">
                <Icon name={it.icon} />
              </span>
              {it.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-3 py-4">
        <LogoutButton />
      </div>
    </aside>
  );
}
