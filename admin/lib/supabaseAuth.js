export async function loginWithPassword(email, password) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!base || !anon) {
    throw new Error("Variables Supabase manquantes (.env.local).");
  }
  const url = `${base.replace(/\/$/, "")}/auth/v1/token?grant_type=password`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      apikey: anon,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.error_description || data?.msg || "Connexion impossible.";
    throw new Error(msg);
  }
  if (!data?.access_token) throw new Error("Réponse d’authentification invalide.");
  return data.access_token;
}
