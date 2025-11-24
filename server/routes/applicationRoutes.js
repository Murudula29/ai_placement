// const express = require("express");
// const { google } = require("googleapis");
// const nodemailer = require("nodemailer");
// const Application = require("../models/Application");
// const router = express.Router();

// /**
//  * ✅ Gmail Transporter Setup using App Password
//  */
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.GMAIL_USER,
//     pass: process.env.GMAIL_APP_PASSWORD,
//   },
// });

// /**
//  * ✅ Route: GET /api/applications/sync
//  * Syncs Google Sheet data into MongoDB (includes Company column)
//  */
// router.get("/sync", async (req, res) => {
//   console.log("➡️ GET /api/applications/sync");

//   try {
//     const SHEET_ID = "13pXaU6Wt4HE5EjT4F6AG3hfVRZ0Pm0I8Xjqin7f_Oyw";
//     const RANGE = "Form Responses 1!A:G";

//     const auth = new google.auth.GoogleAuth({
//       keyFile: "credentials.json",
//       scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
//     });

//     const client = await auth.getClient();
//     const sheets = google.sheets({ version: "v4", auth: client });

//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SHEET_ID,
//       range: RANGE,
//     });

//     const rows = response.data.values;

//     if (!rows || rows.length <= 1) {
//       console.warn("⚠️ No rows found in Google Sheet.");
//       return res.status(404).json({ message: "No form responses found." });
//     }

//     const dataRows = rows.slice(1);
//     console.log(`🔹 Found ${dataRows.length} rows to sync.`);

//     let syncedCount = 0;

//     for (const r of dataRows) {
//       if (!r[1] || !r[2]) continue;

//       const app = {
//         timestamp: r[0]?.trim() || "",
//         name: r[1]?.trim() || "",
//         rollNo: r[2]?.trim() || "",
//         email: r[3]?.trim() || "",
//         department: r[4]?.trim() || "",
//         resumeLink: r[5]?.trim() || "",
//         company: r[6]?.trim() || "N/A",
//         status: "Pending",
//       };

//       await Application.findOneAndUpdate(
//         { rollNo: app.rollNo, company: app.company },
//         app,
//         { upsert: true, new: true }
//       );

//       syncedCount++;
//     }

//     console.log(`✅ Synced ${syncedCount} applications successfully.`);
//     res.status(200).json({
//       message: `✅ Synced ${syncedCount} applications successfully!`,
//       totalSynced: syncedCount,
//     });
//   } catch (error) {
//     console.error("❌ Error syncing applications:", error);
//     res.status(500).json({
//       error: "Failed to sync applications.",
//       details: error.message,
//     });
//   }
// });

// /**
//  * ✅ Route: GET /api/applications
//  * Fetch all applications
//  */
// router.get("/", async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ createdAt: -1 });
//     res.status(200).json(apps);
//   } catch (error) {
//     console.error("❌ Error fetching applications:", error);
//     res.status(500).json({ error: "Failed to fetch applications." });
//   }
// });

// /**
//  * ✅ Route: PUT /api/applications/:id
//  * Update application status + send email
//  */
// router.put("/:id", async (req, res) => {
//   try {
//     const { status } = req.body;

//     if (!["Pending", "Shortlisted", "Rejected"].includes(status)) {
//       return res.status(400).json({ error: "Invalid status value." });
//     }

//     const updated = await Application.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!updated) return res.status(404).json({ error: "Application not found." });

//     console.log(`📢 Updated status: ${updated.name} → ${status}`);

//     // ✅ Send email notification
//     if (updated.email) {
//       let subject, htmlContent;

//       // 🎉 SHORTLISTED TEMPLATE
//       if (status === "Shortlisted") {
//         subject = `🎉 Congratulations ${updated.name}! You’ve been Shortlisted by ${updated.company}`;
//         htmlContent = `
//           <div style="font-family:'Segoe UI',Arial,sans-serif;background-color:#f4f9f4;padding:30px;border-radius:10px;color:#333;">
//             <div style="max-width:600px;margin:auto;background:white;padding:25px;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.1);">
              
//               <h2 style="color:#2e7d32;text-align:center;">🎉 Congratulations, ${updated.name}!</h2>
//               <p style="font-size:16px;line-height:1.6;">
//                 You have been <b style="color:#1b5e20;">Shortlisted</b> for the 
//                 <b>${updated.company}</b> recruitment process.
//               </p>

//               <div style="background:#e8f5e9;border-left:4px solid #4caf50;padding:12px 18px;margin:20px 0;border-radius:6px;">
//                 <p style="margin:0;font-size:15px;">🧑‍💻 <b>Department:</b> ${updated.department}</p>
//                 <p style="margin:5px 0;font-size:15px;">🏢 <b>Company:</b> ${updated.company}</p>
//                 <p style="margin:0;font-size:15px;">📄 <b>Resume:</b> <a href="${updated.resumeLink}" style="color:#388e3c;">View Resume</a></p>
//               </div>

//               <p style="font-size:16px;line-height:1.6;">
//                 The Placement Cell will contact you soon with details about the next round.
//               </p>

//               <div style="text-align:center;margin-top:30px;">
//                 <a href="https://placementportal.vercel.app/student/applied-status" 
//                    style="background-color:#43a047;color:white;padding:12px 25px;text-decoration:none;
//                    border-radius:8px;font-weight:bold;display:inline-block;">
//                   🔍 View Application Status
//                 </a>
//               </div>

//               <hr style="margin:30px 0;border:none;border-top:1px solid #ddd;">
              
//               <p style="font-size:14px;text-align:center;color:#555;">
//                 — Placement Cell, <b>Your College Name</b><br/>
//                 📧 <a href="mailto:placementcell@college.edu" style="color:#2e7d32;">placementcell@college.edu</a>
//               </p>
//             </div>
//           </div>
//         `;
//       }

//       // ❌ REJECTED TEMPLATE
//       else if (status === "Rejected") {
//         subject = `⚠️ Update on Your Application at ${updated.company}`;
//         htmlContent = `
//           <div style="font-family:'Segoe UI',Arial,sans-serif;background-color:#fff7f7;padding:30px;border-radius:10px;color:#333;">
//             <div style="max-width:600px;margin:auto;background:white;padding:25px;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.1);">
              
//               <h2 style="color:#d32f2f;text-align:center;">Dear ${updated.name},</h2>
//               <p style="font-size:16px;line-height:1.6;">
//                 Unfortunately, your application for <b>${updated.company}</b> was not shortlisted this time.
//               </p>

//               <p style="font-size:16px;line-height:1.6;">
//                 Please don’t be discouraged — more opportunities are coming soon. 
//                 Keep improving your skills and stay ready for the next drive.
//               </p>

//               <div style="text-align:center;margin-top:30px;">
//                 <a href="https://placementportal.vercel.app/student/applied-status" 
//                    style="background-color:#e53935;color:white;padding:12px 25px;text-decoration:none;
//                    border-radius:8px;font-weight:bold;display:inline-block;">
//                   📬 Check Application Status
//                 </a>
//               </div>

//               <hr style="margin:30px 0;border:none;border-top:1px solid #ddd;">
              
//               <p style="font-size:14px;text-align:center;color:#555;">
//                 — Placement Cell, <b>Your College Name</b><br/>
//                 📧 <a href="mailto:placementcell@college.edu" style="color:#d32f2f;">placementcell@college.edu</a>
//               </p>
//             </div>
//           </div>
//         `;
//       }

//       // Send the email
//       await transporter.sendMail({
//         from: `"Placement Cell" <${process.env.GMAIL_USER}>`,
//         to: updated.email,
//         subject,
//         html: htmlContent,
//       });

//       console.log(`📧 Email sent to ${updated.email} for status: ${status}`);
//     }

//     res.status(200).json(updated);
//   } catch (error) {
//     console.error("❌ Error updating status or sending email:", error);
//     res.status(500).json({ error: "Failed to update application status or send email." });
//   }
// });

// module.exports = router;




// const express = require("express");
// const { google } = require("googleapis");
// const nodemailer = require("nodemailer");
// const Application = require("../models/Application");
// const router = express.Router();

// /* ============================================================
//    ✅ Gmail Transporter Setup (App Password Required)
// ============================================================ */
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.GMAIL_USER,
//     pass: process.env.GMAIL_APP_PASSWORD,
//   },
// });

// /* ============================================================
//    ✅ POST /api/applications
//    → Adds a new student application (from frontend)
// ============================================================ */
// router.post("/", async (req, res) => {
//   try {
//     const { name, rollNo, email, department, resumeLink, company } = req.body;

//     if (!name || !email || !company) {
//       return res.status(400).json({ error: "Missing required fields" });
//     }

//     // 🛑 Prevent duplicate applications (same student + company)
//     const existing = await Application.findOne({ email, company });
//     if (existing) {
//       return res
//         .status(409)
//         .json({ message: "You have already applied for this company." });
//     }

//     const newApplication = new Application({
//       name,
//       rollNo: rollNo || "N/A",
//       email,
//       department: department || "N/A",
//       resumeLink: resumeLink || "",
//       company,
//       status: "Pending",
//     });

//     await newApplication.save();

//     console.log(`🆕 New Application Recorded: ${name} → ${company}`);
//     res.status(201).json({
//       message: "✅ Application recorded successfully",
//       application: newApplication,
//     });
//   } catch (error) {
//     console.error("❌ Error creating application:", error);
//     res.status(500).json({ error: "Failed to create application" });
//   }
// });

// /* ============================================================
//    ✅ GET /api/applications/sync
//    → Syncs data from Google Sheet into MongoDB
// ============================================================ */
// router.get("/sync", async (req, res) => {
//   console.log("➡️ GET /api/applications/sync");

//   try {
//     const SHEET_ID = "13pXaU6Wt4HE5EjT4F6AG3hfVRZ0Pm0I8Xjqin7f_Oyw";
//     const RANGE = "Form Responses 1!A:G";

//     const auth = new google.auth.GoogleAuth({
//       keyFile: "credentials.json",
//       scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
//     });

//     const client = await auth.getClient();
//     const sheets = google.sheets({ version: "v4", auth: client });

//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SHEET_ID,
//       range: RANGE,
//     });

//     const rows = response.data.values;
//     if (!rows || rows.length <= 1) {
//       console.warn("⚠️ No rows found in Google Sheet.");
//       return res.status(404).json({ message: "No form responses found." });
//     }

//     const dataRows = rows.slice(1);
//     console.log(`🔹 Found ${dataRows.length} rows to sync.`);

//     let syncedCount = 0;

//     for (const r of dataRows) {
//       if (!r[1] || !r[2]) continue;

//       const app = {
//         timestamp: r[0]?.trim() || "",
//         name: r[1]?.trim() || "",
//         rollNo: r[2]?.trim() || "",
//         email: r[3]?.trim() || "",
//         department: r[4]?.trim() || "",
//         resumeLink: r[5]?.trim() || "",
//         company: r[6]?.trim() || "N/A",
//         status: "Pending",
//       };

//       await Application.findOneAndUpdate(
//         { rollNo: app.rollNo, company: app.company },
//         app,
//         { upsert: true, new: true }
//       );

//       syncedCount++;
//     }

//     console.log(`✅ Synced ${syncedCount} applications successfully.`);
//     res.status(200).json({
//       message: `✅ Synced ${syncedCount} applications successfully!`,
//       totalSynced: syncedCount,
//     });
//   } catch (error) {
//     console.error("❌ Error syncing applications:", error);
//     res.status(500).json({
//       error: "Failed to sync applications.",
//       details: error.message,
//     });
//   }
// });

// /* ============================================================
//    ✅ GET /api/applications
//    → Fetch all applications for TPO dashboard
// ============================================================ */
// router.get("/", async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ createdAt: -1 });
//     res.status(200).json(apps);
//   } catch (error) {
//     console.error("❌ Error fetching applications:", error);
//     res.status(500).json({ error: "Failed to fetch applications." });
//   }
// });

// /* ============================================================
//    ✅ PUT /api/applications/:id
//    → Update application status + send email
// ============================================================ */
// router.put("/:id", async (req, res) => {
//   try {
//     const { status } = req.body;

//     if (!["Pending", "Shortlisted", "Rejected"].includes(status)) {
//       return res.status(400).json({ error: "Invalid status value." });
//     }

//     const updated = await Application.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!updated) return res.status(404).json({ error: "Application not found." });

//     console.log(`📢 Updated status: ${updated.name} → ${status}`);

//     // ✅ Send email notification
//     if (updated.email) {
//       let subject, htmlContent;

//       // 🎉 SHORTLISTED TEMPLATE
//       if (status === "Shortlisted") {
//         subject = `🎉 Congratulations ${updated.name}! You’ve been Shortlisted by ${updated.company}`;
//         htmlContent = `
//           <div style="font-family:'Segoe UI',Arial,sans-serif;background-color:#f4f9f4;padding:30px;border-radius:10px;color:#333;">
//             <div style="max-width:600px;margin:auto;background:white;padding:25px;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.1);">
//               <h2 style="color:#2e7d32;text-align:center;">🎉 Congratulations, ${updated.name}!</h2>
//               <p style="font-size:16px;line-height:1.6;">
//                 You have been <b style="color:#1b5e20;">Shortlisted</b> for the 
//                 <b>${updated.company}</b> recruitment process.
//               </p>
//               <div style="background:#e8f5e9;border-left:4px solid #4caf50;padding:12px 18px;margin:20px 0;border-radius:6px;">
//                 <p style="margin:0;font-size:15px;">🧑‍💻 <b>Department:</b> ${updated.department}</p>
//                 <p style="margin:5px 0;font-size:15px;">🏢 <b>Company:</b> ${updated.company}</p>
//                 <p style="margin:0;font-size:15px;">📄 <b>Resume:</b> <a href="${updated.resumeLink}" style="color:#388e3c;">View Resume</a></p>
//               </div>
//               <p style="font-size:16px;line-height:1.6;">
//                 The Placement Cell will contact you soon with details about the next round.
//               </p>
//               <div style="text-align:center;margin-top:30px;">
//                 <a href="https://placementportal.vercel.app/student/applied-status" 
//                    style="background-color:#43a047;color:white;padding:12px 25px;text-decoration:none;
//                    border-radius:8px;font-weight:bold;display:inline-block;">
//                   🔍 View Application Status
//                 </a>
//               </div>
//               <hr style="margin:30px 0;border:none;border-top:1px solid #ddd;">
//               <p style="font-size:14px;text-align:center;color:#555;">
//                 — Placement Cell, <b>Your College Name</b><br/>
//                 📧 <a href="mailto:placementcell@college.edu" style="color:#2e7d32;">placementcell@college.edu</a>
//               </p>
//             </div>
//           </div>
//         `;
//       }

//       // ❌ REJECTED TEMPLATE
//       else if (status === "Rejected") {
//         subject = `⚠️ Update on Your Application at ${updated.company}`;
//         htmlContent = `
//           <div style="font-family:'Segoe UI',Arial,sans-serif;background-color:#fff7f7;padding:30px;border-radius:10px;color:#333;">
//             <div style="max-width:600px;margin:auto;background:white;padding:25px;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.1);">
//               <h2 style="color:#d32f2f;text-align:center;">Dear ${updated.name},</h2>
//               <p style="font-size:16px;line-height:1.6;">
//                 Unfortunately, your application for <b>${updated.company}</b> was not shortlisted this time.
//               </p>
//               <p style="font-size:16px;line-height:1.6;">
//                 Please don’t be discouraged — more opportunities are coming soon. 
//                 Keep improving your skills and stay ready for the next drive.
//               </p>
//               <div style="text-align:center;margin-top:30px;">
//                 <a href="https://placementportal.vercel.app/student/applied-status" 
//                    style="background-color:#e53935;color:white;padding:12px 25px;text-decoration:none;
//                    border-radius:8px;font-weight:bold;display:inline-block;">
//                   📬 Check Application Status
//                 </a>
//               </div>
//               <hr style="margin:30px 0;border:none;border-top:1px solid #ddd;">
//               <p style="font-size:14px;text-align:center;color:#555;">
//                 — Placement Cell, <b>Your College Name</b><br/>
//                 📧 <a href="mailto:placementcell@college.edu" style="color:#d32f2f;">placementcell@college.edu</a>
//               </p>
//             </div>
//           </div>
//         `;
//       }

//       await transporter.sendMail({
//         from: `"Placement Cell" <${process.env.GMAIL_USER}>`,
//         to: updated.email,
//         subject,
//         html: htmlContent,
//       });

//       console.log(`📧 Email sent to ${updated.email} for status: ${status}`);
//     }

//     res.status(200).json(updated);
//   } catch (error) {
//     console.error("❌ Error updating status or sending email:", error);
//     res
//       .status(500)
//       .json({ error: "Failed to update application status or send email." });
//   }
// });

// module.exports = router;




// // server/routes/applicationRoutes.js
// const express = require("express");
// const {
//   createApplication,
//   getApplications,
//   updateStatus,
// } = require("../controllers/applicationController");

// const router = express.Router();

// router.post("/", createApplication);        // Student applies
// router.get("/", getApplications);           // Fetch all applications (TPO)
// router.put("/update-status", updateStatus); // TPO updates status

// module.exports = router;



// // server/routes/applicationRoutes.js
// const express = require("express");
// const router = express.Router();

// const {
//   createApplication,
//   getApplications,
//   updateStatus,
//   syncFromSheet, // ✅ Import added for sync route
// } = require("../controllers/applicationController");

// // ✅ Routes
// router.post("/", createApplication);         // Student applies
// router.get("/", getApplications);            // Fetch all applications (TPO)
// router.put("/update-status", updateStatus);  // TPO updates status
// router.get("/sync", syncFromSheet);          // TPO syncs Google Sheet

// module.exports = router;






// const express = require("express");
// const {
//   createApplication,
//   getApplications,
//   updateStatus,
//   syncApplications,
// } = require("../controllers/applicationController");

// const router = express.Router();

// // Student applies
// router.post("/", createApplication);

// // TPO fetches all applications
// router.get("/", getApplications);

// // Sync applications from Google Sheet
// router.get("/sync", syncApplications);

// // Update application status (Shortlist / Reject)
// router.put("/:id", updateStatus);

// module.exports = router;







// const express = require("express");
// const router = express.Router();
// const Application = require("../models/Application");
// const axios = require("axios");

// // ✅ Get all applications
// router.get("/", async (req, res) => {
//   try {
//     const apps = await Application.find();
//     res.json(apps);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ✅ Safe Sync Route
// router.get("/sync", async (req, res) => {
//   try {
//     console.log("🔁 Starting Google Form data sync...");
//     const GOOGLE_FORM_URL =
//       "https://script.google.com/macros/s/your-script-id/exec"; // <— replace with yours

//     const response = await axios.get(GOOGLE_FORM_URL);
//     const formData = response.data;

//     if (!Array.isArray(formData))
//       return res.status(400).json({ success: false, message: "Invalid form data" });

//     const existingApplications = await Application.find();

//     const merged = formData.map((entry) => {
//       const email = entry.email?.trim().toLowerCase();
//       const existing = existingApplications.find(
//         (app) => app.email === email
//       );

//       if (existing) {
//         return {
//           ...entry,
//           status: existing.status || "Pending",
//           _id: existing._id,
//         };
//       }
//       return { ...entry, status: "Pending" };
//     });

//     for (const record of merged) {
//       await Application.findOneAndUpdate(
//         { email: record.email },
//         {
//           name: record.name,
//           rollNo: record.rollNo,
//           department: record.department,
//           company: record.company || "N/A",
//           resumeLink: record.resumeLink,
//           status: record.status,
//         },
//         { upsert: true, new: true }
//       );
//     }

//     console.log("✅ Google Form data synced successfully");
//     res.json({
//       success: true,
//       message: "✅ Synced successfully without overwriting statuses!",
//       data: merged,
//     });
//   } catch (err) {
//     console.error("❌ Sync failed:", err);
//     res
//       .status(500)
//       .json({ success: false, error: err.message, message: "❌ Sync failed." });
//   }
// });

// // ✅ Update status
// router.put("/update-status", async (req, res) => {
//   try {
//     const { email, status } = req.body;
//     const updated = await Application.findOneAndUpdate(
//       { email },
//       { status },
//       { new: true }
//     );

//     if (!updated)
//       return res.status(404).json({ success: false, error: "Application not found" });

//     res.json({
//       success: true,
//       message: `✅ Status for ${email} updated to ${status}`,
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// module.exports = router;






// const express = require("express");
// const router = express.Router();
// const axios = require("axios");
// const nodemailer = require("nodemailer");
// const Application = require("../models/Application");

// /* ------------------------------------------------------------------
//    📧 EMAIL SETUP (for status notifications)
// ------------------------------------------------------------------ */
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// // ✅ Send email notification when status changes
// const sendStatusEmail = async (to, name, status, company) => {
//   const subject =
//     status === "Shortlisted"
//       ? "🎉 Congratulations! You’ve been shortlisted"
//       : "Application Update - Placement Cell";

//   const message =
//     status === "Shortlisted"
//       ? `<h3 style="color:#16a34a;">Dear ${name},</h3>
//          <p>We’re delighted to inform you that you’ve been <b>shortlisted</b> for the next round at <b>${company}</b>.</p>
//          <p>Best Wishes,<br><b>Training & Placement Cell</b></p>`
//       : `<h3 style="color:#dc2626;">Dear ${name},</h3>
//          <p>Thank you for applying at <b>${company}</b>. Unfortunately, you weren’t shortlisted this time.</p>
//          <p>Keep up your efforts for future opportunities.</p>
//          <p>Regards,<br><b>Training & Placement Cell</b></p>`;

//   try {
//     await transporter.sendMail({
//       from: `"TPO Office" <${process.env.EMAIL_USER}>`,
//       to,
//       subject,
//       html: message,
//     });
//     console.log(`📧 Email sent successfully to ${to} (${status})`);
//   } catch (err) {
//     console.error("❌ Email send failed:", err.message);
//   }
// };

// /* ------------------------------------------------------------------
//    📦 FETCH ALL APPLICATIONS (for TPO Dashboard)
// ------------------------------------------------------------------ */
// router.get("/", async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ updatedAt: -1 });
//     res.json(apps);
//   } catch (err) {
//     console.error("❌ Error fetching applications:", err);
//     res.status(500).json({ error: err.message });
//   }
// });

// /* ------------------------------------------------------------------
//    🧩 ADD NEW APPLICATION (from Apply Now button OR Events)
// ------------------------------------------------------------------ */
// router.post("/", async (req, res) => {
//   try {
//     let { name, rollNo, department, email, company, resumeLink } = req.body;

//     if (!email || !company) {
//       return res.status(400).json({
//         success: false,
//         error: "Missing required fields (email or company).",
//       });
//     }

//     // 🧠 Normalize data
//     email = email.trim().toLowerCase();
//     company = company.trim().toLowerCase();
//     name = name?.trim() || "Unknown";
//     rollNo = rollNo?.trim() || "N/A";
//     department = department?.trim() || "N/A";

//     // 🧠 Check for existing application
//     const existing = await Application.findOne({ email, company });
//     if (existing) {
//       console.log(`⚠️ Already applied: ${email} → ${company}`);
//       return res.status(200).json({
//         success: true,
//         message: "Already applied — record exists.",
//         application: existing,
//       });
//     }

//     // 📝 Create new record
//     const newApp = await Application.create({
//       name,
//       rollNo,
//       department,
//       email,
//       company,
//       resumeLink: resumeLink || "",
//       status: "Pending",
//     });

//     console.log(`📥 New application recorded: ${email} → ${company}`);
//     res.json({
//       success: true,
//       message: "✅ Application recorded successfully!",
//       application: newApp,
//     });
//   } catch (err) {
//     console.error("❌ Error saving application:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// /* ------------------------------------------------------------------
//    🔄 SYNC GOOGLE FORM DATA (TPO-triggered or scheduled)
// ------------------------------------------------------------------ */
// router.get("/sync", async (req, res) => {
//   try {
//     console.log("🔁 Syncing applications from Google Form...");
//     const GOOGLE_FORM_URL =
//       "https://script.google.com/macros/s/AKfycbwxu8ZWbbNy8Ysb3DmhDDBQBJHZbgOxanj7LisTeAaV7hjq5Liwkhx5befUp5295s3f8A/exec";

//     const response = await axios.get(GOOGLE_FORM_URL);
//     const formData = response.data;

//     if (!Array.isArray(formData)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid form data received.",
//       });
//     }

//     const existingApps = await Application.find();

//     for (const entry of formData) {
//       const email =
//         entry["Email Address"]?.trim().toLowerCase() ||
//         entry.email?.trim().toLowerCase();
//       if (!email) continue;

//       const name = (entry["Name"] || entry.name || "Unknown").trim();
//       const rollNo = (entry["Roll Number"] || entry.rollNo || "N/A").trim();
//       const department = (entry["Department"] || entry.department || "N/A").trim();
//       const company = (entry["Company"] || entry.company || "N/A").trim().toLowerCase();
//       const resumeLink = (entry["Resume Link"] || entry.resumeLink || "").trim();

//       const existing = existingApps.find(
//         (a) => a.email === email && a.company === company
//       );

//       if (existing) {
//         const finalStatus =
//           existing.status && existing.status !== "Pending"
//             ? existing.status
//             : "Pending";

//         await Application.findOneAndUpdate(
//           { email, company },
//           {
//             name,
//             rollNo,
//             department,
//             company,
//             resumeLink,
//             status: finalStatus,
//           },
//           { new: true, upsert: true }
//         );
//       } else {
//         await Application.create({
//           name,
//           rollNo,
//           department,
//           company,
//           resumeLink,
//           email,
//           status: "Pending",
//         });
//       }
//     }

//     console.log("✅ Google Form sync complete!");
//     res.json({
//       success: true,
//       message: "✅ Synced successfully from Google Form.",
//     });
//   } catch (err) {
//     console.error("❌ Google Form sync failed:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// /* ------------------------------------------------------------------
//    🟢 UPDATE STATUS (Shortlist / Reject by TPO)
// ------------------------------------------------------------------ */
// router.put("/update-status", async (req, res) => {
//   try {
//     let { email, status, company } = req.body;

//     if (!email || !status || !company) {
//       return res.status(400).json({
//         success: false,
//         error: "Missing fields (email, company, or status).",
//       });
//     }

//     // 🧠 Normalize inputs
//     email = email.trim().toLowerCase();
//     company = company.trim().toLowerCase();

//     const validStatuses = ["Pending", "Shortlisted", "Rejected"];
//     if (!validStatuses.includes(status)) {
//       return res
//         .status(400)
//         .json({ success: false, error: "Invalid status value." });
//     }

//     // 🔍 Find & update
//     const updated = await Application.findOneAndUpdate(
//       { email, company },
//       { status },
//       { new: true }
//     );

//     if (!updated) {
//       console.log(`❌ No match found for: ${email} | ${company}`);
//       return res
//         .status(404)
//         .json({ success: false, error: "Application not found." });
//     }

//     // ✅ Send status update email
//     await sendStatusEmail(
//       updated.email,
//       updated.name,
//       updated.status,
//       updated.company
//     );

//     console.log(`📧 Status email sent to ${updated.email} (${updated.status})`);

//     res.json({
//       success: true,
//       message: `✅ ${updated.email} marked as ${updated.status} and notified.`,
//       updated,
//     });
//   } catch (err) {
//     console.error("❌ Error updating status:", err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// module.exports = router;






// const express = require("express");
// const router = express.Router();
// const axios = require("axios");
// const nodemailer = require("nodemailer");
// const Application = require("../models/Application");

// /* ------------------------------------------------------------------
//    📧 EMAIL SETUP
// ------------------------------------------------------------------ */
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// const sendStatusEmail = async (to, name, status, company) => {
//   try {
//     const subject =
//       status === "Shortlisted"
//         ? "🎉 Congratulations! You’ve been shortlisted"
//         : "Application Update - Placement Cell";

//     const message =
//       status === "Shortlisted"
//         ? `<h3 style="color:#16a34a;">Dear ${name},</h3>
//            <p>You’ve been <b>shortlisted</b> for <b>${company}</b>. 🎉</p>
//            <p>Best Wishes,<br>Training & Placement Cell</p>`
//         : `<h3 style="color:#dc2626;">Dear ${name},</h3>
//            <p>Thank you for applying at <b>${company}</b>. Unfortunately, you were not shortlisted this time.</p>
//            <p>Keep up your efforts!<br>Training & Placement Cell</p>`;

//     await transporter.sendMail({
//       from: `"TPO Office" <${process.env.EMAIL_USER}>`,
//       to,
//       subject,
//       html: message,
//     });

//     console.log(`📧 Email sent to ${to} (${status})`);
//   } catch (err) {
//     console.error("❌ Error sending email:", err.message);
//   }
// };

// /* ------------------------------------------------------------------
//    🟢 FETCH ALL APPLICATIONS
// ------------------------------------------------------------------ */
// router.get("/", async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ updatedAt: -1 });
//     res.json(apps);
//   } catch (err) {
//     console.error("❌ Error fetching applications:", err);
//     res.status(500).json({ error: err.message });
//   }
// });

// /* ------------------------------------------------------------------
//    🟡 ADD NEW APPLICATION (from Apply Now or Google Form)
// ------------------------------------------------------------------ */
// router.post("/", async (req, res) => {
//   try {
//     console.log("📨 Incoming application:", req.body);
//     let { name, rollNo, department, email, company, resumeLink } = req.body;

//     if (!email || !company) {
//       console.error("⚠️ Missing email or company in request:", req.body);
//       return res.status(400).json({
//         success: false,
//         error: "Missing required fields (email or company).",
//       });
//     }

//     email = email.trim().toLowerCase();
//     company = company.trim().toLowerCase();

//     const existing = await Application.findOne({ email, company });
//     if (existing) {
//       console.log("⚠️ Already applied:", email, company);
//       return res.json({
//         success: true,
//         message: "Already applied.",
//         application: existing,
//       });
//     }

//     const app = await Application.create({
//       name: name || "Student",
//       rollNo: rollNo || "N/A",
//       department: department || "N/A",
//       email,
//       company,
//       resumeLink: resumeLink || "",
//       status: "Pending",
//     });

//     console.log(`✅ New application added: ${email} → ${company}`);
//     res.json({
//       success: true,
//       message: "✅ Application recorded successfully!",
//       application: app,
//     });
//   } catch (err) {
//     console.error("❌ Create Error:", err.message);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// /* ------------------------------------------------------------------
//    🔄 SYNC GOOGLE FORM → MONGODB
// ------------------------------------------------------------------ */
// router.get("/sync", async (req, res) => {
//   try {
//     console.log("🔁 Syncing data from Google Form...");
//     const GOOGLE_SCRIPT_URL =
//       "https://script.google.com/macros/s/AKfycbzQyh68r2TVs3u3uHbLZB59CX2ewJFnWUhod91TI8bjyebAnJu5Vs0Jh2NNebA9zh3I/exec";

//     const { data } = await axios.get(GOOGLE_SCRIPT_URL, { timeout: 15000 });

//     if (!Array.isArray(data)) {
//       console.error("❌ Invalid response from Google Apps Script:", data);
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid Google Form data." });
//     }

//     console.log(`📊 ${data.length} entries fetched from sheet.`);

//     for (const entry of data) {
//       const email =
//         (entry["Email id"] || entry["Email Address"] || entry.email || "")
//           .trim()
//           .toLowerCase();
//       if (!email) continue;

//       const company =
//         (entry["Company"] || entry.company || "infosys").trim().toLowerCase();

//       await Application.findOneAndUpdate(
//         { email, company },
//         {
//           $set: {
//             name:
//               entry["Full Name"] ||
//               entry["Name"] ||
//               entry.name ||
//               "Student",
//             rollNo:
//               entry["Roll Number"] ||
//               entry["roll number"] ||
//               entry.rollNo ||
//               "N/A",
//             department: entry["Department"] || entry.department || "N/A",
//             resumeLink:
//               entry["Upload Resume"] ||
//               entry["Resume Link"] ||
//               entry.resumeLink ||
//               "",
//           },
//           $setOnInsert: { status: "Pending" },
//         },
//         { new: true, upsert: true }
//       );
//     }

//     console.log("✅ Sync completed successfully.");
//     res.json({ success: true, message: "✅ Synced successfully from Google Form." });
//   } catch (err) {
//     console.error("❌ Sync Error:", err.message);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// /* ------------------------------------------------------------------
//    🟠 UPDATE STATUS (Shortlist / Reject)
// ------------------------------------------------------------------ */
// router.put("/update-status", async (req, res) => {
//   try {
//     const { email, status, company } = req.body;
//     if (!email || !status || !company)
//       return res
//         .status(400)
//         .json({ success: false, error: "Missing required fields." });

//     const updated = await Application.findOneAndUpdate(
//       { email: email.toLowerCase(), company: company.toLowerCase() },
//       { status },
//       { new: true }
//     );

//     if (!updated)
//       return res
//         .status(404)
//         .json({ success: false, error: "Application not found." });

//     await sendStatusEmail(updated.email, updated.name, updated.status, updated.company);

//     console.log(`✅ Status updated for ${email}: ${status}`);
//     res.json({ success: true, message: "Status updated successfully.", updated });
//   } catch (err) {
//     console.error("❌ Update Error:", err.message);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// module.exports = router;









// /* ------------------------------------------------------------------
//    🔄 SYNC GOOGLE FORM → MONGODB (Updated with academic fields)
// ------------------------------------------------------------------ */
// router.get("/sync", async (req, res) => {
//   try {
//     console.log("🔁 Syncing data from Google Form...");
//     const GOOGLE_SCRIPT_URL =
//       "https://script.google.com/macros/s/AKfycbzQyh68r2TVs3u3uHbLZB59CX2ewJFnWUhod91TI8bjyebAnJu5Vs0Jh2NNebA9zh3I/exec";

//     const { data } = await axios.get(GOOGLE_SCRIPT_URL, { timeout: 15000 });

//     if (!Array.isArray(data)) {
//       console.error("❌ Invalid response from Google Apps Script:", data);
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid Google Form data." });
//     }

//     console.log(`📊 ${data.length} entries fetched from sheet.`);

//     for (const entry of data) {
//       const email =
//         (entry["Email id"] ||
//           entry["Email Address"] ||
//           entry.email ||
//           "")
//           .trim()
//           .toLowerCase();

//       if (!email) continue;

//       const company =
//         (entry["Company"] || entry.company || "infosys").trim().toLowerCase();

//       await Application.findOneAndUpdate(
//         { email, company },
//         {
//           $set: {
//             name:
//               entry["Full Name"] ||
//               entry["Name"] ||
//               entry.name ||
//               "Student",
//             rollNo:
//               entry["Roll Number"] ||
//               entry["roll number"] ||
//               entry.rollNo ||
//               "N/A",
//             department: entry["Department"] || entry.department || "N/A",
//             resumeLink:
//               entry["Upload Resume"] ||
//               entry["Resume Link"] ||
//               entry.resumeLink ||
//               "",
//             // 🎓 New Academic Fields
//             tenthCGPA:
//               entry["10th CGPA"] ||
//               entry["Tenth CGPA"] ||
//               entry["10th Marks"] ||
//               "N/A",
//             interPercentage:
//               entry["INTERMEDIATE PERCENTAGE"] ||
//               entry["Intermediate %"] ||
//               entry["12th Percentage"] ||
//               "N/A",
//             btechCGPA:
//               entry["B.TECH CGPA"] ||
//               entry["BTech CGPA"] ||
//               entry["CGPA"] ||
//               "N/A",
//           },
//           $setOnInsert: { status: "Pending" },
//         },
//         { new: true, upsert: true }
//       );
//     }

//     console.log("✅ Sync completed successfully.");
//     res.json({
//       success: true,
//       message: "✅ Synced successfully from Google Form with academic details.",
//     });
//   } catch (err) {
//     console.error("❌ Sync Error:", err.message);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });








// ✅ Import dependencies
const express = require("express");
const router = express.Router(); // <— this fixes the “router not defined” error
const axios = require("axios");
const nodemailer = require("nodemailer");
const Application = require("../models/Application");

/* ------------------------------------------------------------------
   📧 EMAIL SETUP
------------------------------------------------------------------ */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendStatusEmail = async (to, name, status, company) => {
  try {
    const subject =
      status === "Shortlisted"
        ? "🎉 Congratulations! You’ve been shortlisted"
        : "Application Update - Placement Cell";

    const message =
      status === "Shortlisted"
        ? `<h3 style="color:#16a34a;">Dear ${name},</h3>
           <p>You’ve been <b>shortlisted</b> for <b>${company}</b>. 🎉</p>
           <p>Best Wishes,<br>Training & Placement Cell</p>`
        : `<h3 style="color:#dc2626;">Dear ${name},</h3>
           <p>Thank you for applying at <b>${company}</b>. Unfortunately, you were not shortlisted this time.</p>
           <p>Keep up your efforts!<br>Training & Placement Cell</p>`;

    await transporter.sendMail({
      from: `"TPO Office" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: message,
    });

    console.log(`📧 Email sent to ${to} (${status})`);
  } catch (err) {
    console.error("❌ Error sending email:", err.message);
  }
};

/* ------------------------------------------------------------------
   🟢 FETCH ALL APPLICATIONS
------------------------------------------------------------------ */
router.get("/", async (req, res) => {
  try {
    const apps = await Application.find().sort({ updatedAt: -1 });
    res.json(apps);
  } catch (err) {
    console.error("❌ Error fetching applications:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ------------------------------------------------------------------
   🟡 ADD NEW APPLICATION
------------------------------------------------------------------ */
router.post("/", async (req, res) => {
  try {
    console.log("📨 Incoming application:", req.body);
    let { name, rollNo, department, email, company, resumeLink } = req.body;

    if (!email || !company) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields (email or company).",
      });
    }

    email = email.trim().toLowerCase();
    company = company.trim().toLowerCase();

    const existing = await Application.findOne({ email, company });
    if (existing) {
      console.log("⚠️ Already applied:", email, company);
      return res.json({
        success: true,
        message: "Already applied.",
        application: existing,
      });
    }

    const app = await Application.create({
      name: name || "Student",
      rollNo: rollNo || "N/A",
      department: department || "N/A",
      email,
      company,
      resumeLink: resumeLink || "",
      status: "Pending",
    });

    console.log(`✅ New application added: ${email} → ${company}`);
    res.json({
      success: true,
      message: "✅ Application recorded successfully!",
      application: app,
    });
  } catch (err) {
    console.error("❌ Create Error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* ------------------------------------------------------------------
   🔄 SYNC GOOGLE FORM → MONGODB (Updated with academic fields)
------------------------------------------------------------------ */
router.get("/sync", async (req, res) => {
  try {
    console.log("🔁 Syncing data from Google Form...");
    const GOOGLE_SCRIPT_URL =
      "https://script.google.com/macros/s/AKfycbzQyh68r2TVs3u3uHbLZB59CX2ewJFnWUhod91TI8bjyebAnJu5Vs0Jh2NNebA9zh3I/exec";

    const { data } = await axios.get(GOOGLE_SCRIPT_URL, { timeout: 15000 });

    if (!Array.isArray(data)) {
      console.error("❌ Invalid response from Google Apps Script:", data);
      return res
        .status(400)
        .json({ success: false, message: "Invalid Google Form data." });
    }

    console.log(`📊 ${data.length} entries fetched from sheet.`);

    for (const entry of data) {
      const email =
        (entry["Email id"] ||
          entry["Email Address"] ||
          entry.email ||
          "")
          .trim()
          .toLowerCase();

      if (!email) continue;

      const company =
        (entry["Company"] || entry.company || "infosys").trim().toLowerCase();

      await Application.findOneAndUpdate(
        { email, company },
        {
          $set: {
            name:
              entry["Full Name"] ||
              entry["Name"] ||
              entry.name ||
              "Student",
            rollNo:
              entry["Roll Number"] ||
              entry["roll number"] ||
              entry.rollNo ||
              "N/A",
            department: entry["Department"] || entry.department || "N/A",
            resumeLink:
              entry["Upload Resume"] ||
              entry["Resume Link"] ||
              entry.resumeLink ||
              "",
            // 🎓 New Academic Fields
            tenthCGPA:
              entry["10th CGPA"] ||
              entry["Tenth CGPA"] ||
              entry["10th Marks"] ||
              "N/A",
            interPercentage:
              entry["INTERMEDIATE PERCENTAGE"] ||
              entry["Intermediate %"] ||
              entry["12th Percentage"] ||
              "N/A",
            btechCGPA:
              entry["B.TECH CGPA"] ||
              entry["BTech CGPA"] ||
              entry["CGPA"] ||
              "N/A",
          },
          $setOnInsert: { status: "Pending" },
        },
        { new: true, upsert: true }
      );
    }

    console.log("✅ Sync completed successfully.");
    res.json({
      success: true,
      message: "✅ Synced successfully from Google Form with academic details.",
    });
  } catch (err) {
    console.error("❌ Sync Error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* ------------------------------------------------------------------
   🟠 UPDATE STATUS (Shortlist / Reject)
------------------------------------------------------------------ */
router.put("/update-status", async (req, res) => {
  try {
    const { email, status, company } = req.body;
    if (!email || !status || !company)
      return res
        .status(400)
        .json({ success: false, error: "Missing required fields." });

    const updated = await Application.findOneAndUpdate(
      { email: email.toLowerCase(), company: company.toLowerCase() },
      { status },
      { new: true }
    );

    if (!updated)
      return res
        .status(404)
        .json({ success: false, error: "Application not found." });

    await sendStatusEmail(updated.email, updated.name, updated.status, updated.company);

    console.log(`✅ Status updated for ${email}: ${status}`);
    res.json({ success: true, message: "Status updated successfully.", updated });
  } catch (err) {
    console.error("❌ Update Error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

/* ------------------------------------------------------------------
   ✅ Export Router
------------------------------------------------------------------ */
module.exports = router;
