// server/services/llm.js
const axios = require("axios");

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const HF_TOKEN = process.env.HF_TOKEN;

// ───────────────────────────────
// Groq API — primary LLM service
// ───────────────────────────────
async function groqChat(messages) {
  try {
    const url = "https://api.groq.com/openai/v1/chat/completions";
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GROQ_API_KEY}`,
    };

    const body = {
      model: "llama-3.3-70b-versatile", // ✅ stable model
      messages,
      temperature: 0.4,
      max_tokens: 800,
    };

    const { data } = await axios.post(url, body, { headers });
    return (
      data?.choices?.[0]?.message?.content?.trim() ||
      "Sorry, I couldn’t generate a response."
    );
  } catch (err) {
    console.error("❌ Groq API error:", err.response?.data || err.message);
    return await hfFallback(messages);
  }
}

// ───────────────────────────────
// Hugging Face fallback model
// ───────────────────────────────
async function hfFallback(messages) {
  try {
    const userText =
      Array.isArray(messages) && messages.length
        ? messages[messages.length - 1].content
        : "Hello";

    const url =
      "https://router.huggingface.co/hf-inference/models/mistralai/Mixtral-8x7B-Instruct-v0.1";
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${HF_TOKEN}`,
    };

    const body = { inputs: userText };
    const { data } = await axios.post(url, body, { headers });

    if (Array.isArray(data) && data[0]?.generated_text)
      return data[0].generated_text.trim();

    return typeof data === "string" ? data.slice(0, 1200) : JSON.stringify(data);
  } catch (err) {
    console.error("❌ Hugging Face error:", err.response?.data || err.message);
    return "⚠️ Both AI services are unavailable. Please try again later.";
  }
}

module.exports = { groqChat };
