// const mongoose = require("mongoose");

// const applicationSchema = new mongoose.Schema(
//   {
//     timestamp: {
//       type: String,
//       default: () => new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
//     },
//     name: {
//       type: String,
//       required: [true, "Student name is required"],
//       trim: true,
//     },
//     rollNo: {
//       type: String,
//       required: [true, "Roll number is required"],
//       trim: true,
//       unique: false, // Set to true if each student can only apply once globally
//     },
//     email: {
//       type: String,
//       trim: true,
//       lowercase: true,
//     },
//     department: {
//       type: String,
//       trim: true,
//     },
//     resumeLink: {
//       type: String,
//       trim: true,
//     },
//     company: {
//       type: String,
//       trim: true,
//       default: "N/A",
//     },
//     status: {
//       type: String,
//       enum: ["Pending", "Shortlisted", "Rejected"],
//       default: "Pending",
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Application", applicationSchema);



// const mongoose = require("mongoose");

// const applicationSchema = new mongoose.Schema(
//   {
//     // ✅ Automatically store submission timestamp (India time)
//     timestamp: {
//       type: String,
//       default: () =>
//         new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
//     },

//     // ✅ Student name
//     name: {
//       type: String,
//       required: [true, "Student name is required"],
//       trim: true,
//     },

//     // ✅ Roll number (can make unique if required)
//     rollNo: {
//       type: String,
//       required: [true, "Roll number is required"],
//       trim: true,
//       unique: false, // set to true if each rollNo can only apply once
//     },

//     // ✅ Student email
//     email: {
//       type: String,
//       trim: true,
//       lowercase: true,
//     },

//     // ✅ Department
//     department: {
//       type: String,
//       trim: true,
//     },

//     // ✅ Resume URL
//     resumeLink: {
//       type: String,
//       trim: true,
//     },

//     // ✅ Company name
//     company: {
//       type: String,
//       trim: true,
//       default: "N/A",
//     },

//     // ✅ Application status
//     status: {
//       type: String,
//       enum: ["Pending", "Shortlisted", "Rejected"],
//       default: "Pending",
//     },
//   },
//   { timestamps: true } // Adds createdAt and updatedAt fields
// );

// // ✅ Export the model
// module.exports = mongoose.model("Application", applicationSchema);





// const mongoose = require("mongoose");

// const applicationSchema = new mongoose.Schema(
//   {
//     timestamp: {
//       type: String,
//       default: () =>
//         new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
//     },
//     name: { type: String, required: true, trim: true },
//     rollNo: { type: String, default: "N/A", trim: true },
//     email: { type: String, required: true, lowercase: true, trim: true, index: true },
//     department: { type: String, default: "N/A", trim: true },
//     resumeLink: { type: String, trim: true },
//     company: { type: String, required: true, lowercase: true, trim: true, index: true },
//     status: {
//       type: String,
//       enum: ["Pending", "Shortlisted", "Rejected"],
//       default: "Pending",
//     },
//   },
//   { timestamps: true, collection: "applications" }
// );

// module.exports = mongoose.model("Application", applicationSchema);






// const mongoose = require("mongoose");

// const applicationSchema = new mongoose.Schema(
//   {
//     // 🕓 When the student applied
//     timestamp: {
//       type: String,
//       default: () =>
//         new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
//     },

//     // 👤 Student Info
//     name: { type: String, required: true, trim: true },
//     rollNo: { type: String, default: "N/A", trim: true },
//     email: {
//       type: String,
//       required: true,
//       lowercase: true,
//       trim: true,
//       index: true,
//     },
//     department: { type: String, default: "N/A", trim: true },

//     // 📎 Resume / Supporting Info
//     resumeLink: { type: String, trim: true },

//     // 🏢 Company Info
//     company: {
//       type: String,
//       required: true,
//       lowercase: true,
//       trim: true,
//       index: true,
//     },

//     // 📈 Application Status
//     status: {
//       type: String,
//       enum: ["Pending", "Shortlisted", "Rejected", "Offer", "Placed"],
//       default: "Pending",
//     },

//     // 💰 Analytics-Related Fields
//     ctc: {
//       type: Number,
//       default: 0, // CTC in LPA (for average package calculation)
//     },
//     offerLetterLink: {
//       type: String,
//       trim: true, // Optional: URL of offer letter or proof
//     },

//     // 🧾 TPO Action
//     remarks: {
//       type: String,
//       trim: true, // e.g., "Strong interview performance"
//     },
//   },
//   {
//     timestamps: true,
//     collection: "applications",
//   }
// );

// module.exports = mongoose.model("Application", applicationSchema);





const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    // 🕓 Timestamp
    timestamp: {
      type: String,
      default: () =>
        new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    },

    // 👤 Student Info
    name: { type: String, required: true, trim: true },
    rollNo: { type: String, default: "N/A", trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    department: { type: String, default: "N/A", trim: true },

    // 🎓 Academic Info
    tenthCGPA: { type: String, default: "N/A", trim: true },
    interPercentage: { type: String, default: "N/A", trim: true },
    btechCGPA: { type: String, default: "N/A", trim: true },

    // 📎 Resume / Supporting Info
    resumeLink: { type: String, trim: true },

    // 🏢 Company Info
    company: { type: String, required: true, lowercase: true, trim: true, index: true },

    // 📈 Application Status
    status: {
      type: String,
      enum: ["Pending", "Shortlisted", "Rejected", "Offer", "Placed"],
      default: "Pending",
    },

    // 💰 CTC Info
    ctc: { type: Number, default: 0 },
    offerLetterLink: { type: String, trim: true },
    remarks: { type: String, trim: true },
  },
  { timestamps: true, collection: "applications" }
);

module.exports = mongoose.model("Application", applicationSchema);
