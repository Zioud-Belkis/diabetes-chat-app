/*
# placeholder

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(bodyParser.json());


// Endpoint تاع الاختبار
app.post("/test", (req, res) => {
  const { age, glucose } = req.body;

  let status = "", risk = 0, note = "";

  if(glucose > 180) {
    status = "أنت مريض بالسكري";
    risk = 95;
    note = "توجّه للطبيب ضروري.";
  } else if(glucose > 140) {
    status = "أنت قريب للإصابة";
    risk = 70;
    note = "راقب نظامك الغذائي.";
  } else {
    status = "أنت غير مريض";
    risk = 20;
    note = "حافظ على نمط حياة صحي.";
  }

  res.json({ status, risk, note });
});


// Endpoint تاع الشات
app.post("/chat", (req, res) => {
  const { msg } = req.body;

  let reply = "لم أفهم، ممكن تعاود صياغة السؤال؟";

  if (msg.includes("سكر") || msg.includes("glucose")) {
    reply = "مرض السكري يحتاج متابعة مستمرة. هل عندك أعراض؟";
  }

  if (msg.includes("اعراض") || msg.includes("أعراض")) {
    reply = "الأعراض الشائعة: العطش – التبول الكثير – التعب.";
  }

  if (msg.includes("دواء")) {
    reply = "الدواء يختلف حسب الحالة. راجعي طبيب مختص.";
  }

  res.json({ reply });
});

// تشغيل السيرفر
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));*/