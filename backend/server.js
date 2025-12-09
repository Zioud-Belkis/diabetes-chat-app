const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// ----------------- /predict -----------------
app.post("/predict", (req, res) => {
  try {
    const data = req.body;
    const glucose = parseFloat(data.glucose || 0);
    const age = parseInt(data.age || 0);

    let status, risk, note;

    if (glucose > 180) {
      status = "أنت مريض بالسكري";
      risk = 95;
      note = "راجع الطبيب";
    } else if (glucose > 140) {
      status = "أنت قريب للإصابة";
      risk = 70;
      note = "راقب نظامك الغذائي";
    } else {
      status = "أنت غير مريض";
      risk = 20;
      note = "حافظ على نمط حياة صحي";
    }

    res.json({ status, risk, note, success: true });
  } catch (e) {
    res.json({ success: false, error: e.message });
  }
});

// ----------------- /chat -----------------
app.post("/chat", (req, res) => {
  const msg = (req.body.msg || "").toLowerCase();

  const faq = [
    { keywords: ["سكر", "glucose", "diabetes"], answers: ["مرض السكري يحتاج متابعة مستمرة. هل عندك أعراض؟", "السكري يحتاج مراقبة دورية للسكر. ممكن تحكيلي أكثر عن حالتك؟"] },
    { keywords: ["اعراض", "أعراض", "symptoms"], answers: ["الأعراض الشائعة: العطش – التبول الكثير – التعب.", "تقدر تشمل الأعراض: العطش المستمر، التبول المتكرر، والتعب العام."] },
    { keywords: ["دواء", "medication", "علاج"], answers: ["الدواء يختلف حسب الحالة. راجعي طبيب مختص.", "الدواء يعتمد على نوع السكري، لازم استشارة الطبيب."] },
    { keywords: ["سلام", "اهلا", "مرحبا", "hi", "hello"], answers: ["أهلا! كيفاش نقدر نعاونك اليوم؟", "سلام! واش حوالك؟", "مرحبا! تقدر تسقسي على أي شيء تحب."] },
    { keywords: ["كيفك", "شنو حوالك", "how are you"], answers: ["الحمد لله! وانت؟", "تمام، شكرا على السؤال! واش حوالك؟"] },
    { keywords: ["شكرا", "thanks"], answers: ["على الرحب والسعة!", "مرحبا بك! 😊"] },
    { keywords: ["أنا مريض", "مريض", "i am sick"], answers: ["1️⃣ حافظ على نظام غذائي صحي وتابع مستويات السكر يومياً.\n2️⃣ مارس نشاط رياضي خفيف وراجع طبيبك بانتظام.", "1️⃣ اشرب كمية كافية من الماء وتجنب السكريات.\n2️⃣ راقب وزنك وابتعد عن الضغط النفسي."] }
  ];

  let reply = "لم أفهم، ممكن تعاود صياغة السؤال؟";

  for (const item of faq) {
    for (const word of item.keywords) {
      if (msg.includes(word)) {
        reply = item.answers[Math.floor(Math.random() * item.answers.length)];
        break;
      }
    }
    if (reply !== "لم أفهم، ممكن تعاود صياغة السؤال؟") break;
  }

  res.json({ reply });
});

// ----------------- تشغيل السيرفر -----------------
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

