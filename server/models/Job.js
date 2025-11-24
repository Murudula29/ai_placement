// ✅ server/models/Job.js
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    role: { type: String, required: true },
    ctc: { type: Number, required: true },
    stipend: { type: Number, default: 0 },
    eligibilityCriteria: { type: String, required: true },
    description: { type: String, required: true },
    formLink: { type: String, default: "" },
    date: { type: String, default: "TBD" },
    time: { type: String, default: "N/A" },
    location: { type: String, default: "Online" },
  },
  { timestamps: true, collection: "jobs" }
);

module.exports = mongoose.model("Job", jobSchema);
