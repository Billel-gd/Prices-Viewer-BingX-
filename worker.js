// Cloudflare Worker: limited public BingX market-data proxy for GitHub Pages.
// Deploy as a Worker, then open the app with ?bingxProxy=https://YOUR-WORKER.workers.dev
const ALLOWED_ORIGIN = "https://billel-gd.github.io";
const UPSTREAM = "https://open-api.bingx.com";
const ALLOWED_PREFIXES = [
  "/openApi/spot/v1/ticker/24hr",
  "/openApi/spot/v2/ticker/price",
  "/openApi/swap/v2/quote/ticker",
  "/openApi/swap/v1/ticker/price",
  "/openApi/swap/v1/quote/tradingSchedule"
];

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    const corsOrigin = origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null";
    const headers = {
      "Access-Control-Allow-Origin": corsOrigin,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers });
    if (origin && origin !== ALLOWED_ORIGIN) return new Response("Origin not allowed", { status: 403, headers });
    const incoming = new URL(request.url);
    if (!ALLOWED_PREFIXES.some(path => incoming.pathname === path)) {
      return new Response("Path not allowed", { status: 403, headers });
    }
    const target = new URL(UPSTREAM + incoming.pathname);
    target.search = incoming.search;
    try {
      const upstream = await fetch(target.toString(), {
        method: "GET",
        headers: { "Accept": "application/json", "User-Agent": "PricesViewer-BingX/1.0" }
      });
      const body = await upstream.arrayBuffer();
      headers["Content-Type"] = upstream.headers.get("Content-Type") || "application/json";
      headers["Cache-Control"] = "no-store";
      return new Response(body, { status: upstream.status, headers });
    } catch (error) {
      return new Response(JSON.stringify({ code: -1, msg: "Upstream BingX request failed", detail: String(error) }), {
        status: 502, headers: { ...headers, "Content-Type": "application/json" }
      });
    }
  }
};
