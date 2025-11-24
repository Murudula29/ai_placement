// // // server/routes/resumeRoutes.js
// const express = require("express");
// const router = express.Router();
// const multer = require("multer");

// const {
//   analyzeResume,
//   getAllResumes,
//   downloadResume,
// } = require("../controllers/resumeController");

// // Multer upload config
// const upload = multer({ dest: "uploads/" });

// // 1️⃣ Analyze Resume (AI + Save)
// router.post("/analyze", upload.single("resume"), analyzeResume);

// // // 2️⃣ Get All Resumes (TPO Dashboard)
// // router.get("/all", getAllResumes);

// // // 3️⃣ Download Resume File
// // router.get("/download/:rollNo", downloadResume);

// module.exports = router;
// server/routes/resumeRoutes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");

// Controller functions
const {
  analyzeResume,
  saveResumeData,
  getAllResumes,
  downloadResume,
} = require("../controllers/resumeController");

// Multer file upload config
const upload = multer({ dest: "uploads/" });

/* ---------------- ROUTES ---------------- */

// 1️⃣ Analyze Resume (AI Skill Extraction + Score)
router.post("/analyze", upload.single("resume"), analyzeResume);

// 2️⃣ Save Resume Data (after analysis)
router.post("/save", saveResumeData);



module.exports = router;
