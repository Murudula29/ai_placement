// const mongoose = require("mongoose");

// const studentSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   rollNo: { type: String, required: true, unique: true },
//   department: { type: String, required: true },
//   cgpa: { type: Number, required: true },
//   email: { type: String, required: true, unique: true },
//   placementStatus: { type: String, enum: ["Placed", "Not Placed"], default: "Not Placed" },
//   appliedJobs: [{ type: String }], // optional
// }, { timestamps: true });

// const Student = mongoose.model("Student", studentSchema);

// module.exports = Student;





const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    cgpa: { type: Number, required: true },
    email: { type: String, required: true, unique: true },
    placementStatus: {
      type: String,
      enum: ["Placed", "Not Placed"],
      default: "Not Placed",
    },
    appliedJobs: [{ type: String }],

    // ✅ New nested field for Resume Data
    resumeData: {
      missingSkills: {
        type: [String],
        default: [],
      },
      readinessScore: {
        type: Number,
        default: 0,
      },
    },
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
