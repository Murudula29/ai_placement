// server/controllers/chatbotController.js
const { groqChat } = require("../services/llm");
const { getPlacementSummary } = require("../services/analytics");
const ChatSession = require("../models/ChatSession");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 }, // 8 MB
});

// ───────────────────────────────
// Intent Classification
// ───────────────────────────────
function detectIntent(text = "") {
  const t = text.toLowerCase();
  if (t.includes("resume bullet") || t.includes("hr email")) return "content";
  if (t.includes("prepare for") || t.includes("interview")) return "company";
  if (t.includes("job") || t.includes("recommend")) return "jobreco";
  if (t.includes("roadmap") || t.includes("plan")) return "roadmap";
  if (t.includes("check my resume") || t.includes("document")) return "doccheck";
  if (t.includes("stressed") || t.includes("motivate")) return "motivation";
  if (t.includes("error") || t.includes("not working")) return "issue";
  if (t.includes("placed this month") || t.includes("placement stats")) return "analytics";
  return "general";
}

// ───────────────────────────────
// Chat session management
// ───────────────────────────────
async function getOrCreateSession(sessionId, userEmail) {
  let session = await ChatSession.findOne({ sessionId });
  if (!session) session = await ChatSession.create({ sessionId, userEmail, messages: [] });
  return session;
}

function buildMessages(session, userText) {
  const history = session.messages.slice(-10); // last 10 turns for context
  return [
    { role: "system", content: "You are Placement Plaza's smart placement assistant. Be concise and context-aware." },
    ...history.map((m) => ({
      role: m.role === "bot" ? "assistant" : "user",
      content: m.text,
    })),
    { role: "user", content: userText },
  ];
}

// ───────────────────────────────
// POST /message
// ───────────────────────────────
exports.chatMessage = async (req, res) => {
  try {
    const { text, sessionId, userEmail } = req.body;
    if (!text || !sessionId)
      return res.status(400).json({ error: "text and sessionId required" });

    const session = await getOrCreateSession(sessionId, userEmail);
    const intent = detectIntent(text);

    // 📊 Special case — placement analytics
    if (intent === "analytics") {
      const summary = await getPlacementSummary();
      const reply = await groqChat([
        { role: "system", content: "Summarize placement statistics in 5 concise bullet points with clarity." },
        { role: "user", content: JSON.stringify(summary) },
      ]);

      session.messages.push({ role: "user", text }, { role: "bot", text: reply });
      await session.save();

      return res.json({ intent, reply, action: null });
    }

    // 🧠 Normal multi-turn conversation
    const messages = buildMessages(session, text);
    const reply = await groqChat(messages);

    session.messages.push({ role: "user", text }, { role: "bot", text: reply });
    await session.save();

    let action = null;
    if (intent === "issue") action = { suggestTicket: true };
    if (intent === "doccheck") action = { expectUpload: true };

    res.json({ intent, reply, action });
  } catch (err) {
    console.error("❌ chatMessage error:", err);
    res.status(500).json({ error: "Chatbot processing failed." });
  }
};

// ───────────────────────────────
// POST /upload (resume/doc checker)
// ───────────────────────────────
exports.uploadMiddleware = upload.single("file");

exports.uploadAndAnalyze = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "File required" });

    const name = req.file.originalname.toLowerCase();
    let text = "";

    if (name.endsWith(".pdf")) {
      const pdf = await pdfParse(req.file.buffer);
      text = pdf.text || "";
    } else if (name.endsWith(".docx")) {
      const doc = await mammoth.extractRawText({ buffer: req.file.buffer });
      text = doc.value || "";
    } else {
      return res.status(400).json({ error: "Only PDF/DOCX supported" });
    }

    if (!text.trim()) return res.status(400).json({ error: "Could not extract text" });

    const prompt = [
      { role: "system", content: "You are a strict ATS resume/document reviewer." },
      {
        role: "user",
        content: `Analyze this document and list:
1. Critical issues
2. Missing sections
3. Grammar/style improvements
4. ATS keyword suggestions
5. A corrected summary snippet

Text: ${text.slice(0, 15000)}`,
      },
    ];

    const reply = await groqChat(prompt);
    res.json({ reply });
  } catch (err) {
    console.error("❌ upload error:", err);
    res.status(500).json({ error: "Upload analysis failed" });
  }
};

// ───────────────────────────────
// GET /history
// ───────────────────────────────
exports.getHistory = async (req, res) => {
  try {
    const { sessionId } = req.query;
    const session = await ChatSession.findOne({ sessionId });
    res.json(session ? session.messages : []);
  } catch (err) {
    console.error("❌ getHistory error:", err);
    res.json([]);
  }
};

// ───────────────────────────────
// POST /reset
// ───────────────────────────────
exports.resetHistory = async (req, res) => {
  try {
    const { sessionId } = req.body;
    await ChatSession.findOneAndUpdate(
      { sessionId },
      { $set: { messages: [] } },
      { upsert: true }
    );
    res.json({ ok: true });
  } catch (err) {
    console.error("❌ resetHistory error:", err);
    res.status(500).json({ error: "Failed to reset history" });
  }
};
