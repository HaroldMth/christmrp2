const DEFAULT_API = "http://localhost:4000";

export function getApiUrl() {
  const base = process.env.NEXT_PUBLIC_API_URL || DEFAULT_API;
  return base.replace(/\/$/, "");
}

function unwrapArray(data) {
  if (Array.isArray(data)) return data;
  if (data?.posts) return data.posts;
  if (data?.data) return data.data;
  if (data?.categories) return data.categories;
  if (data?.tags) return data.tags;
  if (data?.comments) return data.comments;
  return [];
}

function unwrapPost(data) {
  if (!data) return null;
  if (data.post) return data.post;
  return data;
}

export async function apiFetch(path, options = {}) {
  const url = `${getApiUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  const { next, cache, headers: hdrs, ...rest } = options;
  const useNextRevalidate =
    next && Object.prototype.hasOwnProperty.call(next, "revalidate");

  const res = await fetch(url, {
    ...rest,
    headers: {
      Accept: "application/json",
      ...(hdrs || {}),
    },
    ...(next ? { next } : {}),
    ...(!useNextRevalidate ? { cache: cache ?? "no-store" } : {}),
  });
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    try {
      err.body = await res.json();
    } catch {
      err.body = null;
    }
    throw err;
  }
  const ct = res.headers.get("content-type");
  if (ct && ct.includes("application/json")) return res.json();
  return null;
}

export async function getPosts({
  page = 1,
  limit = 10,
  category,
  tag,
  search,
} = {}) {
  const q = new URLSearchParams();
  q.set("page", String(page));
  q.set("limit", String(limit));
  if (category) q.set("category", category);
  if (tag) q.set("tag", tag);
  if (search) q.set("search", search);
  const data = await apiFetch(`/api/posts?${q.toString()}`, {
    next: { revalidate: 60 },
  });
  const posts = unwrapArray(data);
  const pagination =
    data?.pagination ||
    data?.meta ||
    (() => {
      const total = data?.total ?? posts.length;
      const totalPages = Math.max(1, Math.ceil(total / limit));
      return { page, limit, total, totalPages };
    })();
  return { posts, pagination };
}

export async function getPostBySlug(slug) {
  const data = await apiFetch(`/api/posts/${encodeURIComponent(slug)}`, {
    next: { revalidate: 30 },
  });
  return unwrapPost(data);
}

export async function getCategories() {
  const data = await apiFetch("/api/categories", { next: { revalidate: 120 } });
  return unwrapArray(data);
}

export async function getTags() {
  const data = await apiFetch("/api/tags", { next: { revalidate: 120 } });
  return unwrapArray(data);
}

export async function incrementShareCount(postId) {
  return apiFetch(`/api/posts/${encodeURIComponent(postId)}/share`, {
    method: "POST",
  });
}

export async function getApprovedComments(postId) {
  const data = await apiFetch(
    `/api/comments/${encodeURIComponent(postId)}`,
    { cache: "no-store" }
  );
  return unwrapArray(data);
}

export async function submitComment({ post_id, name, email, body }) {
  return apiFetch("/api/comments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ post_id, name, email: email || undefined, body }),
  });
}

/** @deprecated alias — tous les commentaires visibles */
export const getPostComments = getApprovedComments;

export async function getQaQuestions() {
  const data = await apiFetch("/api/qa/questions", {
    next: { revalidate: 20 },
  });
  return Array.isArray(data) ? data : [];
}

export async function getQaQuestion(id) {
  return apiFetch(`/api/qa/questions/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
}

export async function postQaQuestion(payload) {
  return apiFetch("/api/qa/questions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function postQaAnswer(questionId, { author_name, body }) {
  return apiFetch(
    `/api/qa/questions/${encodeURIComponent(questionId)}/answers`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author_name, body }),
    }
  );
}

export function firstCategorySlug(post) {
  const c = post?.categories?.[0] || post?.category;
  if (!c) return null;
  return typeof c === "string" ? c : c.slug;
}

export function formatPostDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
