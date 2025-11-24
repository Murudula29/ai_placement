// // const express = require("express");
// // import Student from "../models/Student.js";

// // const router = express.Router();

// // router.get("/", async (req, res) => {
// //   try {
// //     const students = await Student.find();
// //     res.json(students);
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // export default router;





// // // server/routes/studentRoutes.js

// // import express from "express";
// // const Student = require("../models/Student"); // CommonJS import (no .js needed)

// // const router = express.Router();

// // // 📄 GET all students
// // router.get("/", async (req, res) => {
// //   try {
// //     const students = await Student.find();
// //     res.json(students);
// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // });

// // // 🆕 POST new student
// // router.post("/", async (req, res) => {
// //   try {
// //     const newStudent = new Student(req.body);
// //     await newStudent.save();
// //     res.status(201).json(newStudent);
// //   } catch (err) {
// //     res.status(400).json({ message: err.message });
// //   }
// // });

// // module.exports = router;


// const express = require("express");
// import Student from "../models/Student.js";

// const router = express.Router();

// router.get("/", async (req, res) => {
//   try {
//     const students = await Student.find();
//     res.json(students);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// router.post("/", async (req, res) => {
//   try {
//     const newStudent = new Student(req.body);
//     await newStudent.save();
//     res.status(201).json(newStudent);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });

// export default router;





// const express = require("express");
// const Student = require("../models/Student.js");

// const router = express.Router();

// router.get("/", async (req, res) => {
//   try {
//     const students = await Student.find();
//     res.json(students);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;




// const express = require("express");
// const router = express.Router();
// const Student = require("../models/Student");
// const Resume = require("../models/Resume");

// // ✅ Fetch all students along with their resume scores
// router.get("/", async (req, res) => {
//   try {
//     const students = await Student.find();
//     const resumes = await Resume.find();

//     // Merge students with their corresponding resume data
//     const merged = students.map((student) => {
//       const resume = resumes.find((r) => r.rollNo === student.rollNo);
//       return {
//         _id: student._id,
//         name: student.name,
//         rollNo: student.rollNo,
//         department: student.department,
//         cgpa: student.cgpa,
//         email: student.email,
//         readinessScore: resume ? resume.readinessScore : null,
//         missingSkills: resume ? resume.missingSkills : [],
//       };
//     });

//     res.json(merged);
//   } catch (error) {
//     console.error("❌ Error fetching students:", error);
//     res.status(500).json({ error: "Failed to fetch students data" });
//   }
// });

// module.exports = router;






// const express = require("express");
// const router = express.Router();
// const Student = require("../models/Student");
// const Resume = require("../models/Resume");

// // ✅ Fetch all students along with their resume scores
// router.get("/", async (req, res) => {
//   try {
//     const students = await Student.find();
//     const resumes = await Resume.find();

//     // Merge students with their corresponding resume data
//     const merged = students.map((student) => {
//       const resume = resumes.find((r) => r.rollNo === student.rollNo);
//       return {
//         _id: student._id,
//         name: student.name,
//         rollNo: student.rollNo,
//         department: student.department,
//         cgpa: student.cgpa,
//         email: student.email,
//         readinessScore: resume ? resume.readinessScore : null,
//         missingSkills: resume ? resume.missingSkills : [],
//       };
//     });

//     res.json(merged);
//   } catch (error) {
//     console.error("❌ Error fetching students:", error);
//     res.status(500).json({ error: "Failed to fetch students data" });
//   }
// });

// module.exports = router;





const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const Resume = require("../models/Resume");

/* ===========================================================
   ✅ ROUTE 1: Get All Students + Resume Scores
   =========================================================== */
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    const resumes = await Resume.find();

    // Merge students with their corresponding resume data
    const merged = students.map((student) => {
      const resume = resumes.find((r) => r.rollNo === student.rollNo);
      return {
        _id: student._id,
        name: student.name,
        rollNo: student.rollNo,
        department: student.department,
        cgpa: student.cgpa,
        email: student.email,
        readinessScore: resume ? resume.readinessScore : null,
        missingSkills: resume ? resume.missingSkills : [],
      };
    });

    res.json(merged);
  } catch (error) {
    console.error("❌ Error fetching students:", error);
    res.status(500).json({ error: "Failed to fetch students data" });
  }
});

/* ===========================================================
   ✅ ROUTE 2: Sync Student from Frontend Login (Create if not exists)
   =========================================================== */
router.post("/sync", async (req, res) => {
  try {
    const { email, name, rollNo, department, cgpa } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Check if student already exists
    let student = await Student.findOne({ email });

    if (!student) {
      student = new Student({
        name: name || "Student",
        email,
        rollNo: rollNo || `R${Date.now().toString().slice(-5)}`,
        department: department || "CSE",
        cgpa: cgpa || 0,
      });

      await student.save();
      console.log("🆕 New student added:", student.email);
    } else {
      console.log("✅ Existing student found:", student.email);
    }

    res.json({ student });
  } catch (err) {
    console.error("❌ Error syncing student:", err.message);
    res.status(500).json({ error: "Failed to sync student" });
  }
});

module.exports = router;
