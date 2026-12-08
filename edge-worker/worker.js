const TBP_LINKS = [
  '<https://thebestplanner.app/>; rel="alternate"; hreflang="es"',
  '<https://thebestplanner.app/?lang=en>; rel="alternate"; hreflang="en"',
  '<https://thebestplanner.app/?lang=de>; rel="alternate"; hreflang="de"',
  '<https://thebestplanner.app/?lang=pt>; rel="alternate"; hreflang="pt"',
  '<https://thebestplanner.app/?lang=fr>; rel="alternate"; hreflang="fr"',
  '<https://thebestplanner.app/?lang=it>; rel="alternate"; hreflang="it"',
  '<https://thebestplanner.app/>; rel="alternate"; hreflang="x-default"',
  '<https://thebestplanner.app/sitemap.xml>; rel="sitemap"; type="application/xml"',
  '<https://thebestplanner.app/.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '<https://thebestplanner.app/.well-known/ard.json>; rel="ard"; type="application/json"',
  '<https://thebestplanner.app/.well-known/ai-knowledge.json>; rel="describedby"; type="application/json"',
  '<https://thebestplanner.app/llms.txt>; rel="describedby"; type="text/markdown"'
].join(", ");

const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    // 1. Canonical apex redirect: www -> apex (301 permanent)
    if (url.hostname === "www.thebestplanner.app") {
      url.hostname = "thebestplanner.app";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    const pathname = url.pathname;
    const accept = (request.headers.get("accept") || "").toLowerCase();

    // 2. Markdown Content Negotiation on root (Accept: text/markdown)
    if ((pathname === "/" || pathname === "/index.html") && accept.includes("text/markdown")) {
      const mdReq = new Request("https://thebestplanner.app/llms-full.txt", {
        method: request.method === "HEAD" ? "HEAD" : "GET",
        headers: { "Accept": "text/plain" }
      });
      const originRes = await fetch(mdReq);
      const mdText = request.method === "HEAD" ? "" : await originRes.text();
      const estTokens = String(Math.max(1, Math.ceil((mdText.length || 6100) / 4)));
      const headers = new Headers();
      headers.set("Content-Type", "text/markdown; charset=utf-8");
      headers.set("Cache-Control", "public, max-age=3600");
      headers.set("Vary", "Accept");
      headers.set("X-Markdown-Tokens", estTokens);
      headers.set("Content-Signal", CONTENT_SIGNAL);
      headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
      headers.set("Link", TBP_LINKS);
      headers.set("X-TBP-Edge", "cf-agent-ready-v1");
      return new Response(request.method === "HEAD" ? null : mdText, {
        status: originRes.status,
        headers
      });
    }

    // 3. Pass through to GitHub Pages origin and upgrade headers
    const originRes = await fetch(request);
    const headers = new Headers(originRes.headers);

    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Content-Signal", CONTENT_SIGNAL);
    headers.set("X-TBP-Edge", "cf-agent-ready-v1");

    // Allow Notion widget iframes under /widgets/* while protecting main pages
    if (!pathname.startsWith("/widgets/")) {
      headers.set("X-Frame-Options", "SAMEORIGIN");
    }

    if (pathname === "/.well-known/api-catalog") {
      headers.set("Content-Type", "application/linkset+json; charset=utf-8");
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "public, max-age=3600");
    } else if (pathname === "/.well-known/security.txt") {
      headers.set("Content-Type", "text/plain; charset=utf-8");
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "public, max-age=3600");
    } else if (pathname === "/" || pathname === "/index.html") {
      headers.set("Cache-Control", "public, max-age=0, must-revalidate");
      headers.set("Vary", "Accept, Accept-Encoding");
      headers.set("Link", TBP_LINKS);
    } else if ((headers.get("content-type") || "").includes("text/html")) {
      headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    }

    return new Response(originRes.body, {
      status: originRes.status,
      statusText: originRes.statusText,
      headers
    });
  }
};
