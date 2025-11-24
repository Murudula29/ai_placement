// import mongoose from "mongoose";

// const resumeSchema = new mongoose.Schema({
//   missingSkills: {
//     type: [String],
//     required: true,
//   },
//   readinessScore: {
//     type: Number,
//     required: true,
//   },
// });

// export default mongoose.model("Resume", resumeSchema);





// // server/models/Resume.js
// const mongoose = require("mongoose");

// const resumeSchema = new mongoose.Schema({
//   missingSkills: {
//     type: [String],
//     required: true,
//   },
//   readinessScore: {
//     type: Number,
//     required: true,
//   },
// });

// module.exports = mongoose.model("Resume", resumeSchema);





// const mongoose = require("mongoose");

// const resumeSchema = new mongoose.Schema({
//   missingSkills: {
//     type: [String],
//     required: true,
//   },
//   readinessScore: {
//     type: Number,
//     required: true,
//   },
// });

// module.exports = mongoose.model("Resume", resumeSchema);





// const mongoose = require("mongoose");

// const resumeSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     rollNo: { type: String, required: true, unique: true },
//     department: { type: String, required: true },
//     cgpa: { type: Number, required: true },
//     readinessScore: { type: Number, required: true },
//     missingSkills: { type: [String], default: [] },
//   },
//   { timestamps: true, collection: "resumes" } // ✅ force consistent name
// );

// module.exports = mongoose.model("Resume", resumeSchema);





const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    cgpa: { type: Number, required: true },
    readinessScore: { type: Number, required: true },
    missingSkills: { type: [String], default: [] },
  },
  { timestamps: true, collection: "resumes" } // consistent naming
);

module.exports = mongoose.model("Resume", resumeSchema);
