const mongoose = require("mongoose");

const chatHistorySchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  userEmail: { type: String },
  messages: [
    {
      role: { type: String, enum: ["user", "bot"], required: true },
      text: { type: String, required: true },
      timestamp: { type: Date, default: Date.now },
    },
  ],
});

module.exports = mongoose.model("ChatHistory", chatHistorySchema);
