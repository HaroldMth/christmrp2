"use client";

import { useRouter } from "next/navigation";
import { clearToken } from "@/lib/auth";

export default function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        clearToken();
        router.replace("/admin/login");
      }}
      className="w-full rounded-sm border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10"
    >
      Déconnexion
    </button>
  );
}
