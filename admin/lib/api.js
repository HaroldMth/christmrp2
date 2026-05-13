import { getToken } from "./auth.js";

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

export async function adminFetch(path, options = {}) {
  const url = `${getApiUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  const token = getToken();
  const isForm = options.isFormData === true;
  const { body: rawBody, headers: customHeaders, isFormData: _fd, ...rest } =
    options;
  const headers = {
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(customHeaders || {}),
  };
  let body = rawBody;
  if (!isForm && body && typeof body !== "string") {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }

  const res = await fetch(url, {
    ...rest,
    headers,
    body,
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

export async function fetchAllAdminPosts() {
  const limit = 100;
  let page = 1;
  const all = [];
  for (;;) {
    const data = await adminFetch(`/api/posts?page=${page}&limit=${limit}`);
    const posts = unwrapArray(data);
    all.push(...posts);
    const totalPages = data?.pagination?.totalPages;
    if (totalPages != null) {
      if (page >= totalPages) break;
    } else if (posts.length < limit) {
      break;
    }
    page += 1;
    if (page > 50) break;
  }
  return all;
}

export async function publicListCategories() {
  const res = await fetch(`${getApiUrl()}/api/categories`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Catégories indisponibles");
  const data = await res.json();
  return unwrapArray(data);
}

export async function publicListTags() {
  const res = await fetch(`${getApiUrl()}/api/tags`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Étiquettes indisponibles");
  const data = await res.json();
  return unwrapArray(data);
}

export async function uploadImage(file) {
  const fd = new FormData();
  fd.append("image", file);
  return adminFetch("/api/upload", { method: "POST", body: fd, isFormData: true });
}

export async function createPost(body) {
  return adminFetch("/api/posts", { method: "POST", body });
}

export async function updatePost(id, body) {
  return adminFetch(`/api/posts/${encodeURIComponent(id)}`, {
    method: "PUT",
    body,
  });
}

export async function deletePost(id) {
  return adminFetch(`/api/posts/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function listCommentsAdmin() {
  const data = await adminFetch("/api/comments");
  return unwrapArray(data);
}

export async function approveComment(id) {
  return adminFetch(`/api/comments/${encodeURIComponent(id)}/approve`, {
    method: "PATCH",
  });
}

export async function deleteComment(id) {
  return adminFetch(`/api/comments/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function createCategory(name) {
  return adminFetch("/api/categories", { method: "POST", body: { name } });
}

export async function deleteCategory(id) {
  return adminFetch(`/api/categories/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function createTag(name) {
  return adminFetch("/api/tags", { method: "POST", body: { name } });
}

export async function deleteTag(id) {
  return adminFetch(`/api/tags/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function fetchQaQuestionsList() {
  const res = await fetch(`${getApiUrl()}/api/qa/questions`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Q&R indisponible");
  return res.json();
}

export async function fetchQaQuestionDetail(id) {
  const res = await fetch(
    `${getApiUrl()}/api/qa/questions/${encodeURIComponent(id)}`,
    { headers: { Accept: "application/json" }, cache: "no-store" }
  );
  if (!res.ok) throw new Error("Question introuvable");
  return res.json();
}

export async function postQaStaffAnswer(questionId, bodyText) {
  return adminFetch(
    `/api/qa/questions/${encodeURIComponent(questionId)}/answers`,
    {
      method: "POST",
      body: { author_name: "_", body: bodyText },
    }
  );
}
