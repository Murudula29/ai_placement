//Achievement.js
const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    icon: { type: String },
    score: { type: Number },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Achievement", achievementSchema);
