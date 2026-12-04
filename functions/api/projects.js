// Cloudflare Pages Function: /api/projects  (KV binding: PORTFOLIO, secret: ADMIN_PASSWORD)
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const load = async (env) => JSON.parse((await env.PORTFOLIO.get("projects")) || "[]");

export async function onRequestGet({ env }) { return json(await load(env)); }

export async function onRequest({ request, env }) {
  if (request.method === "GET") return onRequestGet({ env });
  if (!env.ADMIN_PASSWORD || request.headers.get("x-admin-password") !== env.ADMIN_PASSWORD) return json({ error: "Złe hasło" }, 401);
  let list = await load(env);
  if (request.method === "POST") { // dodaj lub edytuj
    const p = await request.json();
    const item = { id: p.id || crypto.randomUUID(), name: String(p.name || "").slice(0, 80), type: p.type || "serwer", desc: String(p.desc || "").slice(0, 400), url: String(p.url || "").slice(0, 300), tags: String(p.tags || "").slice(0, 120) };
    if (!item.name) return json({ error: "Podaj nazwę" }, 400);
    const i = list.findIndex((x) => x.id === item.id);
    if (i >= 0) list[i] = item; else list.unshift(item);
  } else if (request.method === "DELETE") {
    const id = new URL(request.url).searchParams.get("id");
    list = list.filter((x) => x.id !== id);
  } else return json({ error: "Method not allowed" }, 405);
  await env.PORTFOLIO.put("projects", JSON.stringify(list));
  return json(list);
}
