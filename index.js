/**
 * AQARNA — Cloudflare Worker
 * Static assets are served from ./public.
 * AI is intentionally disabled until a secure integration and spending
 * controls are explicitly configured. Never put API keys in GitHub.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/status" && request.method === "GET") {
      return Response.json({
        service: "AQARNA",
        status: "online",
        ai: "disabled",
        message: "واجهة عقارنا تعمل. مساعد الذكاء الاصطناعي غير مفعّل حاليًا."
      }, { headers: { "Cache-Control": "no-store" } });
    }

    if (url.pathname === "/api/ask") {
      if (request.method !== "POST") {
        return Response.json({ error: "طريقة الطلب غير مدعومة." }, { status: 405 });
      }
      return Response.json({
        error: "مساعد الذكاء الاصطناعي غير مفعّل حاليًا. لم يتم إرسال أي بيانات إلى مزود خارجي."
      }, {
        status: 503,
        headers: { "Cache-Control": "no-store" }
      });
    }

    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response("AQARNA assets are not configured.", { status: 500 });
  }
};
