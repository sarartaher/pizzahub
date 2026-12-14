const BASE = process.env.NEXT_PUBLIC_SERVER_URL || "https://pizzahub-backend-cyan.vercel.app";
export async function api(path, { method = "GET", body, formData } = {}) {
  const headers = {};
  try { const t = localStorage.getItem("ph_token"); if (t) headers.Authorization = `Bearer ${t}`; } catch {}
  let payload;
  if (formData) payload = formData;
  else if (body !== undefined) { headers["Content-Type"] = "application/json"; payload = JSON.stringify(body); }
  const res = await fetch(`${BASE}${path}`, { method, headers, credentials: "include", body: payload });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}
export const SERVER_URL = BASE;
