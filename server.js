// AQARAK starter API. Keep the API key on the server only.
require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");
const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static("."));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/ask", async (req, res) => {
  try {
    const question = String(req.body?.question || "").trim();
    if (!question) return res.status(400).json({ error: "السؤال مطلوب." });
    if (question.length > 4000) return res.status(400).json({ error: "السؤال أطول من الحد المسموح." });

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL,
      store: false,
      instructions: "أنت مساعد إجرائي لمنصة AQARAK المصرية. قدم معلومات عامة بحذر، واطلب التحقق من النصوص والقرارات الرسمية السارية. لا تصدر حكمًا قانونيًا نهائيًا ولا تدّعِ أنك قدمت طلبًا حكوميًا.",
      input: question
    });
    res.json({ answer: response.output_text || "لم يتمكن النموذج من تكوين إجابة." });
  } catch (err) {
    console.error("AQARAK API error:", err.message);
    res.status(500).json({ error: "حدث خطأ في الخادم. راجع إعدادات التشغيل." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`AQARAK server listening on ${port}`));
