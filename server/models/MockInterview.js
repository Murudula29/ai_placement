const mongoose = require("mongoose");

const mockInterviewSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  question: { type: String, required: true },
  userAnswer: { type: String, required: true },
  feedback: { type: String },
  score: { type: Number },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("MockInterview", mockInterviewSchema);
