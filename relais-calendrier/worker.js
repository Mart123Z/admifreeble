/* Relais du calendrier Outlook pour Admifreeble et SAiM (Cloudflare Workers, offre gratuite).
   Le navigateur n'a pas le droit de lire directement un lien iCal d'Outlook depuis un autre site :
   ce relais le lit à sa place et le renvoie tel quel. Il n'enregistre RIEN (ni lien, ni calendrier).
   Seuls les calendriers Outlook, Google et iCloud sont acceptés, et seulement depuis tes sites. */
const HOSTS = [/(^|\.)office365\.com$/i, /^outlook\.office\.com$/i, /^outlook\.live\.com$/i, /^calendar\.google\.com$/i, /(^|\.)icloud\.com$/i];
const ORIGINS = ["https://mart123z.github.io", "http://localhost:8000", "http://127.0.0.1:8000"];
const MAX = 5 * 1024 * 1024;

export default {
  async fetch(req) {
    const origin = req.headers.get("Origin") || "";
    const cors = { "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0], "Vary": "Origin", "Cache-Control": "no-store" };
    const out = (body, status, type) => new Response(body, { status, headers: Object.assign({ "Content-Type": type || "text/plain; charset=utf-8" }, cors) });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: Object.assign({ "Access-Control-Allow-Methods": "GET", "Access-Control-Max-Age": "86400" }, cors) });
    if (req.method !== "GET") return out("Méthode refusée", 405);
    if (origin && !ORIGINS.includes(origin)) return out("Site non autorisé", 403);
    let target;
    try { target = new URL(String(new URL(req.url).searchParams.get("url") || "").replace(/^webcals?:\/\//i, "https://")); } catch (e) { return out("Lien invalide", 400); }
    if (target.protocol !== "https:" || !HOSTS.some(r => r.test(target.hostname))) return out("Calendrier non accepté", 403);
    let r;
    try { r = await fetch(target.href, { headers: { "Accept": "text/calendar, */*", "User-Agent": "Admifreeble-Agenda/1.0" }, redirect: "follow", cf: { cacheTtl: 0, cacheEverything: false } }); }
    catch (e) { return out("Calendrier injoignable", 502); }
    if (!r.ok) return out("Le calendrier a répondu " + r.status, r.status === 404 ? 404 : 502);
    const text = await r.text();
    if (text.length > MAX) return out("Calendrier trop gros", 413);
    if (!text.includes("BEGIN:VCALENDAR")) return out("Ce lien n’est pas un calendrier iCal", 422);
    return out(text, 200, "text/calendar; charset=utf-8");
  }
};
