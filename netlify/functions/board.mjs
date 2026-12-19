import { getStore } from "@netlify/blobs";

const P = ["Flip", "Fam", "Appie", "Mo", "Frans", "Piet", "Timo", "Hein", "Sil"];
const KEY = "board";
const MAX = 3000;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const today = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Amsterdam" });
const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const getPin = () => (globalThis.Netlify?.env?.get?.("BOARD_PIN") ?? process.env.BOARD_PIN ?? "").trim();

// Past één actie toe op de stand. Geeft een foutmelding terug of null.
export function apply(S, b, day = today()) {
  const op = b && b.op;
  if (op === "add") {
    if (!P.includes(b.f) || !P.includes(b.t) || b.f === b.t) return "onbekende huisgenoot";
    const x = { id: nid(), f: b.f, t: b.t, r: String(b.r ?? "").trim().slice(0, 80), d: day, x: null };
    S.e.push(x);
    if (S.e.length > MAX) S.e.splice(0, S.e.length - MAX);
    S.last = { k: "add", id: x.id };
    return null;
  }
  if (op === "use") {
    const x = b.id
      ? S.e.find((y) => y.id === b.id && !y.x)
      : S.e.find((y) => !y.x && y.f === b.f && y.t === b.t);
    if (!x) return "geen openstaande anytimer";
    x.x = day;
    S.last = { k: "use", id: x.id };
    return null;
  }
  if (op === "del") {
    const i = S.e.findIndex((y) => y.id === b.id);
    if (i < 0) return "niet gevonden";
    const x = S.e.splice(i, 1)[0];
    S.last = { k: "del", e: x, i };
    return null;
  }
  if (op === "undo") {
    const l = S.last;
    if (!l) return "niets om terug te draaien";
    if (l.k === "add") S.e = S.e.filter((x) => x.id !== l.id);
    else if (l.k === "use") { const x = S.e.find((y) => y.id === l.id); if (x) x.x = null; }
    else if (l.k === "del" && l.e) S.e.splice(Math.min(l.i ?? S.e.length, S.e.length), 0, l.e);
    S.last = null;
    return null;
  }
  return "onbekende actie";
}

export default async (req) => {
  const store = getStore({ name: "anytimers", consistency: "strong" });
  const load = async () => {
    const s = await store.get(KEY, { type: "json" });
    return s && Array.isArray(s.e) ? { e: s.e, last: s.last ?? null } : { e: [], last: null };
  };
  const pin = getPin();

  if (req.method === "GET") return json({ ...(await load()), needsPin: !!pin });
  if (req.method !== "POST") return json({ error: "Alleen GET en POST" }, 405);
  if (pin && req.headers.get("x-pin") !== pin) return json({ error: "Verkeerde huiscode" }, 401);

  let body;
  try { body = await req.json(); } catch { return json({ error: "Ongeldig verzoek" }, 400); }

  const S = await load();
  const err = apply(S, body);
  if (err) return json({ error: err, ...S, needsPin: !!pin }, 409);
  await store.setJSON(KEY, S);
  return json({ ...S, needsPin: !!pin });
};

export const config = { path: "/api/board" };
