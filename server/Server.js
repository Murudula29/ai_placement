


// // const express = require("express");
// // const cors = require("cors");
// // const multer = require("multer");
// // const fs = require("fs");
// // const pdfParse = require("pdf-parse");
// // const mammoth = require("mammoth");
// // const dotenv = require("dotenv");
// // const { InferenceClient } = require("@huggingface/inference");

// // dotenv.config();

// // const app = express();
// // const port = process.env.PORT || 5000;
// // const client = new InferenceClient(process.env.HF_TOKEN);

// // app.use(cors());
// // app.use(express.json());
// // const upload = multer({ dest: "uploads/" });

// // // 🧠 Canonical skill list
// // const skillMap = {
// // "react.js": "react",
// // "react": "react",
// // "node.js": "nodejs",
// // "nodejs": "nodejs",
// // "express": "express",
// // "mongodb": "mongodb",
// // "sql": "sql",
// // "nosql": "nosql",
// // "docker": "docker",
// // "aws": "aws",
// // "kubernetes": "kubernetes",
// // "api": "api",
// // "rest api": "api",
// // "restful api": "api",
// // "machine learning": "machine learning",
// // "deep learning": "deep learning",
// // "ai": "ai",
// // "nlp": "nlp",
// // "tensorflow": "tensorflow",
// // "dbms": "dbms",
// // "os": "os",
// // "computer networks": "computer networks",
// // "data analysis": "data analysis",
// // "blockchain": "blockchain"
// // };

// // const canonicalSkills = [...new Set(Object.values(skillMap))];

// // // Utility: Canonicalize and capitalize
// // const canonicalize = (skill) => skillMap[skill.toLowerCase()] || skill.toLowerCase();
// // const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// // // 📄 Text extraction
// // async function extractText(filePath, mimetype) {
// // try {
// // if (mimetype.includes("pdf")) {
// // const buffer = fs.readFileSync(filePath);
// // const data = await pdfParse(buffer);
// // return data.text;
// // } else if (mimetype.includes("word") || filePath.endsWith(".docx")) {
// // const result = await mammoth.extractRawText({ path: filePath });
// // return result.value;
// // } else {
// // return fs.readFileSync(filePath, "utf-8");
// // }
// // } catch (err) {
// // console.error("❌ Error extracting text:", err);
// // return "";
// // }
// // }

// // // 🎯 Extract skills from text using keyword + AI fallback
// // async function extractSkills(text) {
// // if (!text?.trim()) return [];

// // const lowerText = text.toLowerCase();
// // const exactMatches = canonicalSkills.filter((s) => lowerText.includes(s));

// // try {
// // const result = await client.zeroShotClassification({
// // model: "facebook/bart-large-mnli",
// // inputs: { text },
// // parameters: {
// // candidate_labels: canonicalSkills.map(capitalize),
// // multi_label: true,
// // },
// // });

// // const detected = result.labels
// //   .map((l, i) => (result.scores[i] > 0.4 ? canonicalize(l) : null))
// //   .filter(Boolean);

// // return [...new Set([...exactMatches, ...detected])];


// // } catch (err) {
// // console.warn("⚠️ AI skill detection fallback:", err.message);
// // return [...new Set(exactMatches)];
// // }
// // }

// // // 🚀 Route: analyze resume
// // app.post("/api/score", upload.single("resume"), async (req, res) => {
// // let file;
// // try {
// // file = req.file;
// // const jobDescription = req.body.jobDescription || "";

// // if (!file) return res.status(400).json({ error: "Resume file is required" });

// // const resumeText = await extractText(file.path, file.mimetype);
// // if (!resumeText.trim()) throw new Error("Empty or unreadable resume");

// // const resumeSkills = await extractSkills(resumeText);
// // const jobSkills = await extractSkills(jobDescription);

// // // 🧩 Proper missing skill detection
// // const missingSkills = jobSkills.filter((js) => !resumeSkills.includes(js));

// // // 🧠 Sentence similarity (real)
// // const resumeSentences = resumeText
// //   .split(/[\.\n]/)
// //   .map((s) => s.trim())
// //   .filter((s) => s.length > 10)
// //   .slice(0, 20);

// // let similarityScore = 0.5; // fallback
// // try {
// //   const result = await client.sentenceSimilarity({
// //     model: "sentence-transformers/all-MiniLM-L6-v2",
// //     inputs: {
// //       source_sentence: jobDescription,
// //       sentences: resumeSentences,
// //     },
// //   });
// //   similarityScore = Math.max(...result);
// // } catch (err) {
// //   console.warn("⚠️ Similarity fallback:", err.message);
// // }

// // // 🧮 Compute final score
// // const skillScore =
// //   jobSkills.length > 0
// //     ? Math.min(resumeSkills.length / jobSkills.length, 1)
// //     : 1;
// // const finalScore = Math.round((0.7 * skillScore + 0.3 * similarityScore) * 100);

// // // 🪄 Capitalize + dedupe for frontend display
// // const displayDetected = [...new Set(resumeSkills.map(capitalize))];
// // const displayMissing = [...new Set(missingSkills.map(capitalize))];

// // const improvement =
// //   displayMissing.length > 0
// //     ? `Add or highlight skills like: ${displayMissing.join(", ")}`
// //     : "Excellent! Your resume already covers the key skills.";

// // res.json({
// //   score: Math.min(finalScore, 100),
// //   detectedSkills: displayDetected,
// //   missingSkills: displayMissing,
// //   improvement,
// // });


// // } catch (err) {
// // console.error("❌ Error analyzing resume:", err);
// // res.status(500).json({ error: "Failed to analyze resume." });
// // } finally {
// // if (file && file.path && fs.existsSync(file.path)) fs.unlinkSync(file.path);
// // }
// // });

// // app.listen(port, () =>
// // console.log("✅ Server running on http://localhost:${port}"));





// // const express = require("express");
// // const cors = require("cors");
// // require("dotenv").config();

// // const resumeRoutes = require("./routes/resumeRoutes");
// // //const roadmapRoutes = require("./routes/roadmapRoutes");
// // // const trackerRoutes = require("./routes/trackerRoutes");
// // // const overviewRoutes = require("./routes/overviewRoutes");

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // // ✅ Routes
// // app.use("/api/resume", resumeRoutes);
// // //app.use("/api/roadmap", roadmapRoutes);
// // // app.use("/api/tracker", trackerRoutes);
// // // app.use("/api/overview", overviewRoutes);

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));





// // server/server.js

// // const express = require("express");
// // const cors = require("cors");
// // require("dotenv").config();

// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes =require( "./routes/overviewRoutes.js");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes =require( "./routes/studentRoutes.js");




// // const app = express();
// // app.use(cors());
// // app.use(express.json());


// // // ✅ Register routes
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));






// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // Import routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes.js");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes.js");

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // // ✅ MongoDB Connection (for MongoDB Compass)
// // mongoose
// //   .connect("mongodb://localhost:27017/resumeDB", {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => console.log("✅ MongoDB Connected Successfully (Compass)"))
// //   .catch((err) => console.error("❌ MongoDB Connection Failed:", err));

// // // ✅ Register routes
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));






// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // Import routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes.js");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes.js");

// // const app = express();
// // app.use(cors());
// // app.use(express.json());

// // // ✅ MongoDB Connection (for MongoDB Compass)
// // mongoose
// //   .connect("mongodb://localhost:27017/resumeDB", {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => console.log("✅ MongoDB Connected Successfully (Compass)"))
// //   .catch((err) => console.error("❌ MongoDB Connection Failed:", err));

// // // ✅ Logger to track requests
// // app.use((req, res, next) => {
// //   console.log(`➡️ Request: ${req.method} ${req.url}`);
// //   next();
// // });

// // // ✅ Register routes
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));






// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");

// // const app = express();

// // // ✅ Middleware
// // app.use(cors());
// // app.use(express.json());

// // // ✅ MongoDB Connection (for MongoDB Compass)
// // mongoose
// //   .connect("mongodb://localhost:27017/resumeDB", {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => console.log("✅ MongoDB Connected Successfully (Compass)"))
// //   .catch((err) => console.error("❌ MongoDB Connection Failed:", err));

// // // ✅ Logger to track every incoming request
// // app.use((req, res, next) => {
// //   console.log(`➡️ Request: ${req.method} ${req.url}`);
// //   next();
// // });

// // // ✅ Register All Routes
// // app.use("/api/resume", resumeRoutes); // Handles /analyze and /all
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);

// // // ✅ Root endpoint for quick health check
// // app.get("/", (req, res) => {
// //   res.send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // // ✅ Start Server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () =>
// //   console.log(`🚀 Server running on: http://localhost:${PORT}`)
// // );





// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");

// // const app = express();

// // // ✅ Middleware
// // app.use(cors());
// // app.use(express.json());

// // // ✅ MongoDB Connection (for MongoDB Compass)
// // mongoose
// //   .connect("mongodb://localhost:27017/resumeDB", {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully (Compass)");
// //     console.log(`📦 Database Name: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => console.error("❌ MongoDB Connection Failed:", err));

// // // ✅ Logger to track every incoming request
// // app.use((req, res, next) => {
// //   console.log(`➡️ Request: ${req.method} ${req.url}`);
// //   next();
// // });

// // // ✅ Register All Routes
// // app.use("/api/resume", resumeRoutes); // Handles /analyze and /all
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);

// // // ✅ Root endpoint for quick health check
// // app.get("/", (req, res) => {
// //   res.send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // // ✅ Start Server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () =>
// //   console.log(`🚀 Server running on: http://localhost:${PORT}`)
// // );





// // import express from "express";
// // import cors from "cors";
// // import mongoose from "mongoose";
// // import dotenv from "dotenv";

// // // ✅ Load environment variables
// // dotenv.config();

// // import resumeRoutes from "./routes/resumeRoutes.js";
// // import roadmapRoutes from "./routes/roadmapRoutes.js";
// // import overviewRoutes from "./routes/overviewRoutes.js";
// // import trackerRoutes from "./routes/trackerRoutes.js";
// // import studentRoutes from "./routes/studentRoutes.js";

// // const app = express();

// // // ✅ Middleware
// // app.use(cors());
// // app.use(express.json());

// // // ✅ MongoDB Connection
// // const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully (Compass or Atlas)");
// //     console.log(`📦 Database Name: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // // ✅ Logger for every request
// // app.use((req, res, next) => {
// //   console.log(`➡️ ${req.method} ${req.originalUrl}`);
// //   next();
// // });

// // // ✅ Register Routes
// // app.use("/api/resume", resumeRoutes);   // Resume analysis & data
// // app.use("/api/roadmap", roadmapRoutes); // Roadmap + quizzes
// // app.use("/api/overview", overviewRoutes); // Dashboard overview
// // app.use("/api/tracker", trackerRoutes); // Mock interview tracker
// // app.use("/api/students", studentRoutes); // Student data management

// // // ✅ Root endpoint for quick health check
// // app.get("/", (req, res) => {
// //   res.send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // // ✅ Global Error Handler (Optional but useful)
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // // ✅ Start the server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on: http://localhost:${PORT}`);
// // });




// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes (CommonJS)
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");



// // const app = express();

// // // ✅ Middleware
// // app.use(cors());
// // app.use(express.json());

// // // ✅ MongoDB Connection
// // const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully (Compass or Atlas)");
// //     console.log(`📦 Database Name: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // // ✅ Logger for every request
// // app.use((req, res, next) => {
// //   console.log(`➡️ ${req.method} ${req.originalUrl}`);
// //   next();
// // });

// // // ✅ Register Routes
// // app.use("/api/resume", resumeRoutes); // Resume analysis & data
// // app.use("/api/roadmap", roadmapRoutes); // Roadmap + quizzes
// // app.use("/api/overview", overviewRoutes); // Dashboard overview
// // app.use("/api/tracker", trackerRoutes); // Mock interview tracker
// // app.use("/api/students", studentRoutes); // Student data management
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/applications", applicationRoutes)

// // // ✅ Root endpoint for quick health check
// // app.get("/", (req, res) => {
// //   res.send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // // ✅ Global Error Handler
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // // ✅ Start Server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on: http://localhost:${PORT}`);
// // });






// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes (CommonJS)
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes");



// // // ✅ Import Resume model for direct data saving
// // const Resume = require("./models/Resume");

// // const app = express();

// // // ✅ Middleware
// // app.use(cors());
// // app.use(express.json());

// // // ✅ MongoDB Connection
// // const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully (Compass or Atlas)");
// //     console.log(`📦 Database Name: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // // ✅ Logger for every request
// // app.use((req, res, next) => {
// //   console.log(`➡️ ${req.method} ${req.originalUrl}`);
// //   next();
// // });

// // // ✅ Register Routes
// // app.use("/api/resume", resumeRoutes); // Resume analysis & data
// // app.use("/api/roadmap", roadmapRoutes); // Roadmap + quizzes
// // app.use("/api/overview", overviewRoutes); // Dashboard overview
// // app.use("/api/tracker", trackerRoutes); // Mock interview tracker
// // app.use("/api/students", studentRoutes); // Student data management
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/applications", applicationRoutes);
// // const userRoutes = require("./routes/userRoutes");
// // app.use("/api/users", userRoutes);


// // // ✅ Direct POST route for Google Apps Script
// // app.post("/api/resume", async (req, res) => {
// //   console.log("📦 Data received from Apps Script:", req.body);
// //   try {
// //     const newResume = new Resume(req.body);
// //     await newResume.save();
// //     res.status(200).json({ message: "Data saved successfully!" });
// //   } catch (error) {
// //     console.error("❌ Error saving data:", error);
// //     res.status(500).json({ error: "Failed to save data" });
// //   }
// // });

// // // ✅ Root endpoint for quick health check
// // app.get("/", (req, res) => {
// //   res.send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // // ✅ Global Error Handler
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // // ✅ Start Server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on: http://localhost:${PORT}`);
// // });





// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes (CommonJS)
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes"); // only once at the top


// // // ✅ Import Resume model for direct data saving
// // const Resume = require("./models/Resume");

// // const app = express();

// // // ✅ Middleware
// // app.use(cors());
// // app.use(express.json());

// // // ✅ MongoDB Connection
// // const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully (Compass or Atlas)");
// //     console.log(`📦 Database Name: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // // ✅ Logger for every request
// // app.use((req, res, next) => {
// //   console.log(`➡️ ${req.method} ${req.originalUrl}`);
// //   next();
// // });

// // // ✅ Register Routes
// // app.use("/api/resume", resumeRoutes); // Resume analysis & data
// // app.use("/api/roadmap", roadmapRoutes); // Roadmap + quizzes
// // app.use("/api/overview", overviewRoutes); // Dashboard overview
// // app.use("/api/tracker", trackerRoutes); // Mock interview tracker
// // app.use("/api/students", studentRoutes); // Student data management
// // app.use("/api/jobs", jobRoutes); // Job listings
// // app.use("/api/applications", applicationRoutes); // Applications for companies
// // app.use("/api/users", userRoutes);
// //  // ✅ User role-based routes

// // // ✅ Direct POST route for Google Apps Script
// // app.post("/api/resume", async (req, res) => {
// //   console.log("📦 Data received from Apps Script:", req.body);
// //   try {
// //     const newResume = new Resume(req.body);
// //     await newResume.save();
// //     res.status(200).json({ message: "Data saved successfully!" });
// //   } catch (error) {
// //     console.error("❌ Error saving data:", error);
// //     res.status(500).json({ error: "Failed to save data" });
// //   }
// // });

// // // ✅ Root endpoint for quick health check
// // app.get("/", (req, res) => {
// //   res.send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // // ✅ Global Error Handler
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // // ✅ Start Server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on: http://localhost:${PORT}`);
// // });






// // // server/server.js
// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes"); // ✅ Correct and only import

// // // ✅ Import Models
// // const Resume = require("./models/Resume");

// // const app = express();

// // // ✅ Middleware
// // app.use(
// //   cors({
// //     origin: "http://localhost:3000", // Your React frontend URL
// //     credentials: true,
// //   })
// // );
// // app.use(express.json());

// // // ✅ MongoDB Connection
// // const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully (Compass or Atlas)");
// //     console.log(`📦 Database Name: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // // ✅ Logger for every request
// // app.use((req, res, next) => {
// //   console.log(`➡️ ${req.method} ${req.originalUrl}`);
// //   next();
// // });

// // // ✅ Register Routes
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/applications", applicationRoutes);
// // app.use("/api/users", userRoutes); // ✅ User role-based routes

// // // ✅ Direct POST route for Google Apps Script
// // app.post("/api/resume", async (req, res) => {
// //   console.log("📦 Data received from Apps Script:", req.body);
// //   try {
// //     const newResume = new Resume(req.body);
// //     await newResume.save();
// //     res.status(200).json({ message: "✅ Data saved successfully!" });
// //   } catch (error) {
// //     console.error("❌ Error saving data:", error);
// //     res.status(500).json({ error: "Failed to save data" });
// //   }
// // });

// // // ✅ Health Check Route
// // app.get("/", (req, res) => {
// //   res.send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // // ✅ Global Error Handler
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // // ✅ Start Server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on: http://localhost:${PORT}`);
// // });



// // // server/server.js
// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes");

// // // ✅ Import Models
// // const Resume = require("./models/Resume");

// // const app = express();

// // /* -----------------------------------
// //    ✅ MIDDLEWARE CONFIGURATION
// // ----------------------------------- */
// // app.use(
// //   cors({
// //     origin: ["http://localhost:3000", "https://your-ngrok-domain.ngrok-free.dev"],
// //     credentials: true,
// //   })
// // );
// // app.use(express.json());

// // /* -----------------------------------
// //    ✅ MONGODB CONNECTION
// // ----------------------------------- */
// // const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully (Compass or Atlas)");
// //     console.log(`📦 Database Name: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // /* -----------------------------------
// //    ✅ LOGGER MIDDLEWARE
// // ----------------------------------- */
// // app.use((req, res, next) => {
// //   console.log(`➡️ [${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
// //   next();
// // });

// // /* -----------------------------------
// //    ✅ REGISTER ROUTES
// // ----------------------------------- */
// // app.use("/api/resume", resumeRoutes);          // Resume analysis & data
// // app.use("/api/roadmap", roadmapRoutes);        // Roadmap + quizzes
// // app.use("/api/overview", overviewRoutes);      // Dashboard overview
// // app.use("/api/tracker", trackerRoutes);        // Mock interview tracker
// // app.use("/api/students", studentRoutes);       // Student data management
// // app.use("/api/jobs", jobRoutes);               // Job listings
// // app.use("/api/applications", applicationRoutes); // Job applications
// // app.use("/api/users", userRoutes);             // Role-based login/signup

// // /* -----------------------------------
// //    ✅ DIRECT POST FOR GOOGLE APPS SCRIPT
// // ----------------------------------- */
// // app.post("/api/resume", async (req, res) => {
// //   console.log("📦 Data received from Apps Script:", req.body);
// //   try {
// //     const newResume = new Resume(req.body);
// //     await newResume.save();
// //     res.status(200).json({ message: "✅ Resume data saved successfully!" });
// //   } catch (error) {
// //     console.error("❌ Error saving resume data:", error);
// //     res.status(500).json({ error: "Failed to save data" });
// //   }
// // });

// // /* -----------------------------------
// //    ✅ HEALTH CHECK
// // ----------------------------------- */
// // app.get("/", (req, res) => {
// //   res.send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // /* -----------------------------------
// //    ✅ GLOBAL ERROR HANDLER
// // ----------------------------------- */
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // /* -----------------------------------
// //    ✅ START SERVER
// // ----------------------------------- */
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running at: http://localhost:${PORT}`);
// // });










// // // server/server.js
// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");



// // // ✅ Import Models
// // const Resume = require("./models/Resume");

// // const app = express();

// // /* -----------------------------------
// //    ✅ MIDDLEWARE CONFIGURATION
// // ----------------------------------- */
// // app.use(
// //   cors({
// //     origin: [
// //       "http://localhost:3000", 
// //       "https://your-ngrok-domain.ngrok-free.dev"
// //     ],
// //     credentials: true,
// //   })
// // );

// // app.use(express.json());

// // /* -----------------------------------
// //    ✅ MONGODB CONNECTION
// // ----------------------------------- */
// // const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully");
// //     console.log(`📦 Using Database: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // /* -----------------------------------
// //    ✅ LOGGER MIDDLEWARE
// // ----------------------------------- */
// // app.use((req, res, next) => {
// //   console.log(`➡️ [${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
// //   next();
// // });

// // /* -----------------------------------
// //    ✅ REGISTER API ROUTES
// // ----------------------------------- */
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/users", userRoutes);
// // app.use("/api/applications", applicationRoutes);

// // /* -----------------------------------
// //    ✅ DIRECT POST ENDPOINT FOR GOOGLE APPS SCRIPT
// //    (Only use this if external Google Apps Script sends POST requests)
// // ----------------------------------- */
// // app.post("/api/resume/direct", async (req, res) => {
// //   console.log("📦 Data received from Apps Script:", req.body);
// //   try {
// //     const newResume = new Resume(req.body);
// //     await newResume.save();
// //     res.status(200).json({ message: "✅ Resume data saved successfully!" });
// //   } catch (error) {
// //     console.error("❌ Error saving resume data:", error);
// //     res.status(500).json({ error: "Failed to save data" });
// //   }
// // });

// // /* -----------------------------------
// //    ✅ HEALTH CHECK ENDPOINT
// // ----------------------------------- */
// // app.get("/", (req, res) => {
// //   res.status(200).send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // /* -----------------------------------
// //    ✅ HANDLE 404 ROUTES
// // ----------------------------------- */
// // app.use((req, res) => {
// //   res.status(404).json({ error: "Route not found" });
// // });

// // /* -----------------------------------
// //    ✅ GLOBAL ERROR HANDLER
// // ----------------------------------- */
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // /* -----------------------------------
// //    ✅ START SERVER
// // ----------------------------------- */
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running at: http://localhost:${PORT}`);
// // });





// // // server/server.js
// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes"); // ✅ added this missing import

// // // ✅ Import Models
// // const Resume = require("./models/Resume");

// // // Initialize Express
// // const app = express();

// // /* -----------------------------------
// //    ✅ MIDDLEWARE CONFIGURATION
// // ----------------------------------- */
// // app.use(
// //   cors({
// //     origin: [
// //       "http://localhost:3000",
// //       "https://your-ngrok-domain.ngrok-free.dev",
// //     ],
// //     credentials: true,
// //   })
// // );

// // app.use(express.json());

// // /* -----------------------------------
// //    ✅ MONGODB CONNECTION
// // ----------------------------------- */
// // const MONGO_URI =
// //   process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully");
// //     console.log(`📦 Using Database: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // /* -----------------------------------
// //    ✅ LOGGER MIDDLEWARE
// // ----------------------------------- */
// // app.use((req, res, next) => {
// //   console.log(
// //     `➡️ [${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`
// //   );
// //   next();
// // });

// // /* -----------------------------------
// //    ✅ REGISTER API ROUTES
// // ----------------------------------- */
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/users", userRoutes);
// // app.use("/api/applications", applicationRoutes);

// // /* -----------------------------------
// //    ✅ DIRECT POST ENDPOINT FOR GOOGLE APPS SCRIPT
// // ----------------------------------- */
// // app.post("/api/resume/direct", async (req, res) => {
// //   console.log("📦 Data received from Apps Script:", req.body);
// //   try {
// //     const newResume = new Resume(req.body);
// //     await newResume.save();
// //     res.status(200).json({ message: "✅ Resume data saved successfully!" });
// //   } catch (error) {
// //     console.error("❌ Error saving resume data:", error);
// //     res.status(500).json({ error: "Failed to save data" });
// //   }
// // });

// // /* -----------------------------------
// //    ✅ HEALTH CHECK ENDPOINT
// // ----------------------------------- */
// // app.get("/", (req, res) => {
// //   res
// //     .status(200)
// //     .send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // /* -----------------------------------
// //    ✅ HANDLE 404 ROUTES
// // ----------------------------------- */
// // app.use((req, res) => {
// //   res.status(404).json({ error: "Route not found" });
// // });

// // /* -----------------------------------
// //    ✅ GLOBAL ERROR HANDLER
// // ----------------------------------- */
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // /* -----------------------------------
// //    ✅ START SERVER
// // ----------------------------------- */
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running at: http://localhost:${PORT}`);
// // });









// // // server/server.js
// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes");

// // // ✅ Import Models
// // const Resume = require("./models/Resume");
// // const Application = require("./models/Application"); // ✅ Corrected model import

// // // ✅ Initialize Express
// // const app = express();

// // /* -----------------------------------
// //    ✅ MIDDLEWARE CONFIGURATION
// // ----------------------------------- */
// // app.use(
// //   cors({
// //     origin: [
// //       "http://localhost:3000",
// //       "https://your-ngrok-domain.ngrok-free.dev", // update this if using a real ngrok domain
// //     ],
// //     credentials: true,
// //   })
// // );

// // app.use(express.json());

// // /* -----------------------------------
// //    ✅ MONGODB CONNECTION
// // ----------------------------------- */
// // const MONGO_URI =
// //   process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully");
// //     console.log(`📦 Using Database: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // /* -----------------------------------
// //    ✅ LOGGER MIDDLEWARE (for debugging)
// // ----------------------------------- */
// // app.use((req, res, next) => {
// //   console.log(
// //     `➡️ [${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`
// //   );
// //   next();
// // });

// // /* -----------------------------------
// //    ✅ REGISTER API ROUTES
// // ----------------------------------- */
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/users", userRoutes);
// // app.use("/api/applications", applicationRoutes);

// // /* -----------------------------------
// //    ✅ DIRECT POST ENDPOINT FOR GOOGLE APPS SCRIPT
// // ----------------------------------- */
// // app.post("/api/resume/direct", async (req, res) => {
// //   console.log("📦 Data received from Apps Script:", req.body);
// //   try {
// //     const newResume = new Resume(req.body);
// //     await newResume.save();
// //     res.status(200).json({ message: "✅ Resume data saved successfully!" });
// //   } catch (error) {
// //     console.error("❌ Error saving resume data:", error);
// //     res.status(500).json({ error: "Failed to save data" });
// //   }
// // });

// // /* -----------------------------------
// //    ✅ HEALTH CHECK ENDPOINT
// // ----------------------------------- */
// // app.get("/", (req, res) => {
// //   res
// //     .status(200)
// //     .send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // /* -----------------------------------
// //    ✅ HANDLE 404 ROUTES
// // ----------------------------------- */
// // app.use((req, res) => {
// //   res.status(404).json({ error: "Route not found" });
// // });

// // /* -----------------------------------
// //    ✅ GLOBAL ERROR HANDLER
// // ----------------------------------- */
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // /* -----------------------------------
// //    ✅ START SERVER
// // ----------------------------------- */
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running at: http://localhost:${PORT}`);
// // });







// // // server/server.js
// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // ✅ Import Routes
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes");
// // const JobRoutes = require("./routes/JobRoutes");

// // // ✅ Import Models
// // const Resume = require("./models/Resume");
// // const Application = require("./models/Application"); // ✅ Corrected import path

// // // ✅ Initialize Express
// // const app = express();

// // /* -----------------------------------
// //    ✅ MIDDLEWARE CONFIGURATION
// // ----------------------------------- */
// // app.use(
// //   cors({
// //     origin: [
// //       "http://localhost:3000",
// //       "https://your-ngrok-domain.ngrok-free.dev", // update this with your actual ngrok domain if using one
// //     ],
// //     credentials: true,
// //   })
// // );

// // app.use(express.json());

// // /* -----------------------------------
// //    ✅ MONGODB CONNECTION
// // ----------------------------------- */
// // const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";

// // mongoose
// //   .connect(MONGO_URI, {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
// //   .then(() => {
// //     console.log("✅ MongoDB Connected Successfully");
// //     console.log(`📦 Using Database: ${mongoose.connection.name}`);
// //   })
// //   .catch((err) => {
// //     console.error("❌ MongoDB Connection Failed:", err.message);
// //     process.exit(1);
// //   });

// // /* -----------------------------------
// //    ✅ LOGGER MIDDLEWARE (for debugging)
// // ----------------------------------- */
// // app.use((req, res, next) => {
// //   console.log(
// //     `➡️ [${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`
// //   );
// //   next();
// // });

// // /* -----------------------------------
// //    ✅ REGISTER API ROUTES
// // ----------------------------------- */
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/users", userRoutes);
// // app.use("/api/applications", applicationRoutes);
// // app.use("/api/jobs", jobRoutes);

// // /* -----------------------------------
// //    ✅ DIRECT POST ENDPOINT FOR GOOGLE APPS SCRIPT
// // ----------------------------------- */
// // app.post("/api/resume/direct", async (req, res) => {
// //   console.log("📦 Data received from Apps Script:", req.body);
// //   try {
// //     const newResume = new Resume(req.body);
// //     await newResume.save();
// //     res.status(200).json({ message: "✅ Resume data saved successfully!" });
// //   } catch (error) {
// //     console.error("❌ Error saving resume data:", error);
// //     res.status(500).json({ error: "Failed to save data" });
// //   }
// // });

// // /* -----------------------------------
// //    ✅ HEALTH CHECK ENDPOINT
// // ----------------------------------- */
// // app.get("/", (req, res) => {
// //   res
// //     .status(200)
// //     .send("🚀 Server is running and MongoDB is connected successfully!");
// // });

// // /* -----------------------------------
// //    ✅ HANDLE 404 ROUTES
// // ----------------------------------- */
// // app.use((req, res) => {
// //   res.status(404).json({ error: "Route not found" });
// // });

// // /* -----------------------------------
// //    ✅ GLOBAL ERROR HANDLER
// // ----------------------------------- */
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Global Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // /* -----------------------------------
// //    ✅ START SERVER
// // ----------------------------------- */
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running at: http://localhost:${PORT}`);
// // });









// // // ✅ server/server.js
// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes");

// // const Resume = require("./models/Resume");
// // const Application = require("./models/Application");

// // const app = express();
// // app.use(
// //   cors({
// //     origin: [
// //       "http://localhost:3000",
// //       "https://your-ngrok-domain.ngrok-free.dev",
// //     ],
// //     credentials: true,
// //   })
// // );
// // app.use(express.json());

// // // 🧩 MongoDB
// // mongoose
// //   .connect(process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB")
// //   .then(() => console.log("✅ MongoDB Connected"))
// //   .catch((err) => console.error("❌ MongoDB Error:", err));

// // // 🧾 Logger
// // app.use((req, res, next) => {
// //   console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
// //   next();
// // });

// // // 🛠 Routes
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/users", userRoutes);
// // app.use("/api/applications", applicationRoutes);

// // // ✅ Health check
// // app.get("/", (req, res) => res.send("🚀 Server running successfully!"));

// // // ✅ Error handling
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));






// // // ✅ server/server.js
// // const express = require("express");
// // const cors = require("cors");
// // const mongoose = require("mongoose");
// // require("dotenv").config();

// // // 📦 Import route files
// // const resumeRoutes = require("./routes/resumeRoutes");
// // const roadmapRoutes = require("./routes/roadmapRoutes");
// // const overviewRoutes = require("./routes/overviewRoutes");
// // const trackerRoutes = require("./routes/trackerRoutes");
// // const studentRoutes = require("./routes/studentRoutes");
// // const jobRoutes = require("./routes/JobRoutes");
// // const applicationRoutes = require("./routes/applicationRoutes");
// // const userRoutes = require("./routes/userRoutes");
// // const announcementRoutes = require("./routes/announcementRoutes"); // ✅ NEW
// // const analyticsRoutes = require("./routes/analyticsRoutes");



// // // 📦 Import models (if used elsewhere)
// // const Resume = require("./models/Resume");
// // const Application = require("./models/Application");

// // const app = express();

// // // 🌐 Middleware setup
// // app.use(
// //   cors({
// //     origin: [
// //       "http://localhost:3000",
// //       "https://your-ngrok-domain.ngrok-free.dev",
// //     ],
// //     credentials: true,
// //   })
// // );
// // app.use(express.json());

// // // 🧩 MongoDB connection
// // mongoose
// //   .connect(process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB")
// //   .then(() => console.log("✅ MongoDB Connected"))
// //   .catch((err) => console.error("❌ MongoDB Error:", err));

// // // 🧾 Request logger
// // app.use((req, res, next) => {
// //   console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
// //   next();
// // });

// // // 🛠 API Routes
// // app.use("/api/resume", resumeRoutes);
// // app.use("/api/roadmap", roadmapRoutes);
// // app.use("/api/overview", overviewRoutes);
// // app.use("/api/tracker", trackerRoutes);
// // app.use("/api/students", studentRoutes);
// // app.use("/api/jobs", jobRoutes);
// // app.use("/api/users", userRoutes);
// // app.use("/api/applications", applicationRoutes);
// // app.use("/api/announcements", announcementRoutes); // ✅ NEW route registered
// // app.use("/api/analytics", analyticsRoutes);




// // // 🩺 Health check route
// // app.get("/", (req, res) => res.send("🚀 Server running successfully!"));

// // // ❌ Error handling
// // app.use((err, req, res, next) => {
// //   console.error("🔥 Error:", err.stack);
// //   res.status(500).json({ error: "Internal Server Error" });
// // });

// // // 🚀 Start the server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () =>
// //   console.log(`🚀 Server running on http://localhost:${PORT}`)
// // );




// // server/server.js
// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mongoose");
// require("dotenv").config();

// // 📦 Import existing route files
// const resumeRoutes = require("./routes/resumeRoutes");
// const roadmapRoutes = require("./routes/roadmapRoutes");
// const overviewRoutes = require("./routes/overviewRoutes");
// const trackerRoutes = require("./routes/trackerRoutes");
// const studentRoutes = require("./routes/studentRoutes");
// const jobRoutes = require("./routes/JobRoutes");
// const applicationRoutes = require("./routes/applicationRoutes");
// const userRoutes = require("./routes/userRoutes");
// const announcementRoutes = require("./routes/announcementRoutes");
// const analyticsRoutes = require("./routes/analyticsRoutes");
// const chatbotRoutes = require("./routes/chatbotRoutes");




// // 📦 NEW: Support Ticket Route
// const ticketRoutes = require("./routes/ticketRoutes");

// const app = express();

// // 🌐 Middleware setup
// app.use(
//   cors({
//     origin: [
//       "http://localhost:3000",
//       "https://your-ngrok-domain.ngrok-free.dev",
//     ],
//     credentials: true,
//   })
// );

// app.use(express.json());

// // 🧩 MongoDB connection
// mongoose
//   .connect(process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB")
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.log("❌ MongoDB Error:", err));

// // 🧾 Request logger
// app.use((req, res, next) => {
//   console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
//   next();
// });


// // 🛠 API Routes
// app.use("/api/resume", resumeRoutes);
// app.use("/api/roadmap", roadmapRoutes);
// app.use("/api/overview", overviewRoutes);
// app.use("/api/tracker", trackerRoutes);
// app.use("/api/students", studentRoutes);
// app.use("/api/jobs", jobRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/applications", applicationRoutes);
// app.use("/api/announcements", announcementRoutes);
// app.use("/api/analytics", analyticsRoutes);
// app.use("/api/chatbot", chatbotRoutes);


// // ⭐ NEW Support Ticket API
// app.use("/api/tickets", ticketRoutes);



// // 🩺 Health Check route
// app.get("/", (req, res) => res.send("🚀 Server running successfully!"));



// // ❌ Error handler
// app.use((err, req, res, next) => {
//   console.error("🔥 Error:", err.stack);
//   res.status(500).json({ error: "Internal Server Error" });
// });

// // 🚀 Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () =>
//   console.log(`🚀 Server running on http://localhost:${PORT}`)
// );
// server/server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const resumeRoutes = require("./routes/resumeRoutes");
const roadmapRoutes = require("./routes/roadmapRoutes");
const overviewRoutes = require("./routes/overviewRoutes");
const trackerRoutes = require("./routes/trackerRoutes");
const studentRoutes = require("./routes/studentRoutes");
const jobRoutes = require("./routes/JobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const userRoutes = require("./routes/userRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const chatbotRoutes = require("./routes/chatbotRoutes");
const ticketRoutes = require("./routes/ticketRoutes");

const app = express();

// allow React dev origin (add others if needed)
app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  })
);

app.use(express.json());

// Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB";
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Simple logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Register routes (each only once)
app.use("/api/resume", resumeRoutes);
app.use("/api/roadmap", roadmapRoutes);
app.use("/api/overview", overviewRoutes);
app.use("/api/tracker", trackerRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/tickets", ticketRoutes);

// health check
app.get("/", (req, res) => res.send("🚀 Server running successfully!"));

// global error handler
app.use((err, req, res, next) => {
  console.error("🔥 Global Error:", err.stack || err);
  res.status(500).json({ error: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
