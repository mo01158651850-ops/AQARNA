
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/status") {
      return Response.json({
        status: "online",
        app: "AQARNA",
        ai: "disabled",
        message: "عقارنا يعمل بنجاح"
      });
    }

    if (url.pathname === "/api/ask" && request.method === "POST") {
      return Response.json(
        {
          error: "AI_DISABLED",
          message: "المساعد الذكي غير مفعّل حاليًا. لم يتم إرسال رسالتك إلى أي خدمة خارجية."
        },
        { status: 503 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};
