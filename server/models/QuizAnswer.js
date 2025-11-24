const mongoose = require("mongoose");

const quizAnswerSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  skill: { type: String, required: true },
  answers: { type: Array, default: [] },
  score: { type: Number, default: 0 },
  total: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("QuizAnswer", quizAnswerSchema);
