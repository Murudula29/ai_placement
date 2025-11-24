// // controllers/applicationController.js
// const Application = require("../models/Application");

// // ✅ Get all applications (for TPO view)
// exports.getAllApplications = async (req, res) => {
//   try {
//     const applications = await Application.find();
//     res.status(200).json(applications);
//   } catch (error) {
//     console.error("❌ Error fetching applications:", error);
//     res.status(500).json({ error: "Failed to fetch applications" });
//   }
// };

// // ✅ Update application status (Shortlist / Reject)
// exports.updateApplicationStatus = async (req, res) => {
//   try {
//     const { email, status } = req.body;

//     if (!email || !status) {
//       return res.status(400).json({ error: "Email and status are required." });
//     }

//     const updatedApp = await Application.findOneAndUpdate(
//       { email },
//       { $set: { status } },
//       { new: true }
//     );

//     if (!updatedApp) {
//       return res.status(404).json({ error: "Application not found" });
//     }

//     res.status(200).json({
//       message: "✅ Application status updated successfully",
//       application: updatedApp,
//     });
//   } catch (error) {
//     console.error("❌ Error updating status:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // ✅ Get applications for a specific student
// exports.getApplicationsByEmail = async (req, res) => {
//   try {
//     const { email } = req.params;
//     const applications = await Application.find({ email });

//     if (!applications.length) {
//       return res.status(404).json({ error: "No applications found for this student" });
//     }

//     res.status(200).json(applications);
//   } catch (error) {
//     console.error("❌ Error fetching student's applications:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };





// // server/controllers/applicationController.js
// const Application = require("../models/Application");

// /**
//  * ✅ Record a new student application
//  */
// exports.createApplication = async (req, res) => {
//   try {
//     const { name, rollNo, email, department, company, resumeLink } = req.body;

//     if (!email || !name || !rollNo) {
//       return res.status(400).json({ error: "Name, Roll No, and Email are required." });
//     }

//     const existing = await Application.findOne({ email, company });
//     if (existing) {
//       return res.status(400).json({ error: "Application already exists for this company." });
//     }

//     const newApp = new Application({
//       name,
//       rollNo,
//       email,
//       department,
//       company: company || "N/A",
//       resumeLink: resumeLink || "",
//       status: "Pending",
//     });

//     await newApp.save();
//     res.status(201).json({ message: "✅ Application recorded successfully!", newApp });
//   } catch (err) {
//     console.error("❌ Error while recording application:", err);
//     res.status(500).json({ error: "Internal server error while recording your application." });
//   }
// };

// /**
//  * ✅ Get all applications
//  */
// exports.getApplications = async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ createdAt: -1 });
//     res.status(200).json(apps);
//   } catch (err) {
//     console.error("❌ Error fetching applications:", err);
//     res.status(500).json({ error: "Failed to fetch applications." });
//   }
// };

// /**
//  * ✅ Update application status (TPO)
//  */
// exports.updateStatus = async (req, res) => {
//   try {
//     const { email, status } = req.body;

//     if (!email || !status) {
//       return res.status(400).json({ error: "Email and new status are required." });
//     }

//     const app = await Application.findOneAndUpdate(
//       { email },
//       { status },
//       { new: true }
//     );

//     if (!app) {
//       return res.status(404).json({ error: "Application not found." });
//     }

//     res.status(200).json({ message: `✅ Status updated to ${status}`, app });
//   } catch (err) {
//     console.error("❌ Error updating status:", err);
//     res.status(500).json({ error: "Internal server error." });
//   }
// };





// // server/controllers/applicationController.js
// const Application = require("../models/Application");
// const { google } = require("googleapis");
// const path = require("path");

// /**
//  * ✅ Create a new application
//  */
// exports.createApplication = async (req, res) => {
//   try {
//     const { name, rollNo, email, department, company, resumeLink } = req.body;

//     if (!email || !name || !rollNo) {
//       return res.status(400).json({ error: "Name, Roll No, and Email are required." });
//     }

//     const existing = await Application.findOne({ email, company });
//     if (existing) {
//       return res.status(400).json({ error: "Application already exists for this company." });
//     }

//     const newApp = new Application({
//       name,
//       rollNo,
//       email,
//       department,
//       company: company || "N/A",
//       resumeLink: resumeLink || "",
//       status: "Pending",
//     });

//     await newApp.save();
//     res.status(201).json({ message: "✅ Application recorded successfully!", newApp });
//   } catch (err) {
//     console.error("❌ Error while recording application:", err);
//     res.status(500).json({ error: "Internal server error while recording your application." });
//   }
// };

// /**
//  * ✅ Get all applications
//  */
// exports.getApplications = async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ createdAt: -1 });
//     res.status(200).json(apps);
//   } catch (err) {
//     console.error("❌ Error fetching applications:", err);
//     res.status(500).json({ error: "Failed to fetch applications." });
//   }
// };

// /**
//  * ✅ Update application status
//  */
// exports.updateStatus = async (req, res) => {
//   try {
//     const { email, status } = req.body;

//     if (!email || !status) {
//       return res.status(400).json({ error: "Email and new status are required." });
//     }

//     const app = await Application.findOneAndUpdate({ email }, { status }, { new: true });
//     if (!app) return res.status(404).json({ error: "Application not found." });

//     res.status(200).json({ message: `✅ Status updated to ${status}`, app });
//   } catch (err) {
//     console.error("❌ Error updating status:", err);
//     res.status(500).json({ error: "Internal server error." });
//   }
// };

// /**
//  * ✅ Sync applications from Google Sheet
//  */
// exports.syncFromSheet = async (req, res) => {
//   try {
//     const SHEET_ID = "13pXaU6Wt4HE5EjT4F6AG3hfVRZ0Pm0I8Xjqin7f_Oyw"; // Replace with your Sheet ID
//     const RANGE = "Form Responses 1!A:G";

//     const keyPath = path.join(__dirname, "..", "credentials.json");
//     const auth = new google.auth.GoogleAuth({
//       keyFilename: keyPath,
//       scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
//     });

//     const sheets = google.sheets({ version: "v4", auth });
//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SHEET_ID,
//       range: RANGE,
//     });

//     const rows = response.data.values;
//     if (!rows || rows.length <= 1) {
//       return res.status(404).json({ error: "No data found in Google Sheet." });
//     }

//     const dataRows = rows.slice(1);
//     let synced = 0;

//     for (const r of dataRows) {
//       const [timestamp, name, rollNo, email, department, resumeLink, company] = r;

//       if (!rollNo || !email) continue;

//       await Application.findOneAndUpdate(
//         { rollNo, company },
//         {
//           timestamp: timestamp || new Date().toLocaleString("en-IN"),
//           name,
//           rollNo,
//           email,
//           department,
//           resumeLink,
//           company: company || "N/A",
//           status: "Pending",
//         },
//         { upsert: true, new: true }
//       );
//       synced++;
//     }

//     res.status(200).json({ message: `✅ Synced ${synced} applications.` });
//   } catch (error) {
//     console.error("❌ Google Sheet Sync Error:", error);
//     res.status(500).json({ error: "Failed to sync data from Google Sheet." });
//   }
// };




// const { google } = require("googleapis");
// const Application = require("../models/Application");
// const path = require("path");
// const fs = require("fs");

// // ✅ Google Sheet config
// const SHEET_ID = "13pXaU6Wt4HE5EjT4F6AG3hfVRZ0Pm0I8Xjqin7f_Oyw";
// const RANGE = "Form Responses 1!A:G";
// const credentialsPath = path.join(__dirname, "../credentials.json");

// const auth = new google.auth.GoogleAuth({
//   keyFile: credentialsPath,
//   scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
// });

// /**
//  * ✅ Create a new application
//  */
// exports.createApplication = async (req, res) => {
//   try {
//     const { name, rollNo, email, department, company, resumeLink } = req.body;

//     if (!email || !name || !rollNo) {
//       return res.status(400).json({ error: "Name, Roll No, and Email are required." });
//     }

//     const existing = await Application.findOne({ email, company });
//     if (existing) {
//       return res.status(400).json({ error: "Application already exists for this company." });
//     }

//     const newApp = new Application({
//       name,
//       rollNo,
//       email,
//       department,
//       company: company || "N/A",
//       resumeLink: resumeLink || "",
//       status: "Pending",
//     });

//     await newApp.save();
//     res.status(201).json({ message: "✅ Application recorded successfully!", newApp });
//   } catch (err) {
//     console.error("❌ Error while recording application:", err);
//     res.status(500).json({ error: "Internal server error while recording your application." });
//   }
// };

// /**
//  * ✅ Fetch all applications
//  */
// exports.getApplications = async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ createdAt: -1 });
//     res.status(200).json(apps);
//   } catch (err) {
//     console.error("❌ Error fetching applications:", err);
//     res.status(500).json({ error: "Failed to fetch applications." });
//   }
// };

// /**
//  * ✅ Update application status (Shortlist / Reject)
//  */
// exports.updateStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     if (!status) {
//       return res.status(400).json({ error: "Status is required." });
//     }

//     const updatedApp = await Application.findByIdAndUpdate(
//       id,
//       { status },
//       { new: true }
//     );

//     if (!updatedApp) {
//       return res.status(404).json({ error: "Application not found." });
//     }

//     res.status(200).json({
//       message: `✅ ${updatedApp.name}'s status updated to ${status}`,
//       status: updatedApp.status,
//     });
//   } catch (err) {
//     console.error("❌ Error updating status:", err);
//     res.status(500).json({ error: "Internal server error." });
//   }
// };

// /**
//  * ✅ Sync Google Sheet Data into MongoDB
//  */
// exports.syncApplications = async (req, res) => {
//   try {
//     const sheets = google.sheets({ version: "v4", auth: await auth.getClient() });

//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SHEET_ID,
//       range: RANGE,
//     });

//     const rows = response.data.values;
//     if (!rows || rows.length === 0) {
//       return res.status(404).json({ message: "No data found in Google Sheet." });
//     }

//     const headers = rows[0];
//     const dataRows = rows.slice(1);

//     const formattedData = dataRows.map((r) => ({
//       timestamp: r[0],
//       name: r[1],
//       rollNo: r[2],
//       email: r[3],
//       department: r[4],
//       resumeLink: r[5],
//       status: r[6] || "Pending",
//     }));

//     await Application.deleteMany({});
//     await Application.insertMany(formattedData);

//     res.status(200).json({ message: `✅ Synced ${formattedData.length} records successfully!` });
//   } catch (error) {
//     console.error("❌ Error syncing data:", error);
//     res.status(500).json({ error: "Failed to sync data from Google Sheet." });
//   }
// };




// const { google } = require("googleapis");
// const Application = require("../models/Application");
// const path = require("path");
// const fs = require("fs");

// // ✅ Google Sheet config
// const SHEET_ID = "13pXaU6Wt4HE5EjT4F6AG3hfVRZ0Pm0I8Xjqin7f_Oyw";
// const RANGE = "Form Responses 1!A:G";
// const credentialsPath = path.join(__dirname, "../credentials.json");

// // ✅ Ensure credentials file exists
// if (!fs.existsSync(credentialsPath)) {
//   console.error("❌ ERROR: credentials.json not found at", credentialsPath);
// }

// // ✅ Google Auth
// const auth = new google.auth.GoogleAuth({
//   keyFile: credentialsPath,
//   scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
// });

// /**
//  * ✅ Create a new application (for students)
//  */
// exports.createApplication = async (req, res) => {
//   try {
//     const { name, rollNo, email, department, company, resumeLink } = req.body;

//     if (!email || !name || !rollNo) {
//       return res.status(400).json({ error: "Name, Roll No, and Email are required." });
//     }

//     const existing = await Application.findOne({ email, company });
//     if (existing) {
//       return res.status(400).json({ error: "Application already exists for this company." });
//     }

//     const newApp = new Application({
//       name,
//       rollNo,
//       email,
//       department,
//       company: company || "N/A",
//       resumeLink: resumeLink || "",
//       status: "Pending",
//     });

//     await newApp.save();
//     console.log(`✅ New application added for ${email} (${company || "N/A"})`);
//     res.status(201).json({ message: "✅ Application recorded successfully!", newApp });
//   } catch (err) {
//     console.error("❌ Error while recording application:", err);
//     res.status(500).json({ error: "Internal server error while recording your application." });
//   }
// };

// /**
//  * ✅ Fetch all applications (for TPO dashboard)
//  */
// exports.getApplications = async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ createdAt: -1 });
//     console.log(`📦 Fetched ${apps.length} applications from DB`);
//     res.status(200).json(apps);
//   } catch (err) {
//     console.error("❌ Error fetching applications:", err);
//     res.status(500).json({ error: "Failed to fetch applications." });
//   }
// };

// /**
//  * ✅ Update application status (Shortlist / Reject)
//  */
// exports.updateStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     if (!status) {
//       return res.status(400).json({ error: "Status is required." });
//     }

//     // Validate ObjectId format
//     if (!id.match(/^[0-9a-fA-F]{24}$/)) {
//       return res.status(400).json({ error: "Invalid application ID." });
//     }

//     const updatedApp = await Application.findByIdAndUpdate(
//       id,
//       { status },
//       { new: true }
//     );

//     if (!updatedApp) {
//       return res.status(404).json({ error: "Application not found." });
//     }

//     console.log(`✅ ${updatedApp.name}'s status updated to ${status}`);
//     res.status(200).json({
//       message: `✅ ${updatedApp.name}'s status updated to ${status}`,
//       status: updatedApp.status,
//     });
//   } catch (err) {
//     console.error("❌ Error updating status:", err);
//     res.status(500).json({ error: "Internal server error while updating status." });
//   }
// };

// /**
//  * ✅ Sync Google Sheet Data → MongoDB
//  */
// exports.syncApplications = async (req, res) => {
//   try {
//     console.log("🚀 Starting Google Sheet sync...");
//     console.log("✅ Using credentials from:", credentialsPath);
//     console.log("✅ Sheet ID:", SHEET_ID);

//     const client = await auth.getClient();
//     const sheets = google.sheets({ version: "v4", auth: client });

//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SHEET_ID,
//       range: RANGE,
//     });

//     const rows = response.data.values;
//     if (!rows || rows.length === 0) {
//       return res.status(404).json({ message: "No data found in Google Sheet." });
//     }

//     const headers = rows[0];
//     const dataRows = rows.slice(1);

//     const formattedData = dataRows.map((r) => ({
//       timestamp: r[0] || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
//       name: r[1] || "Unknown",
//       rollNo: r[2] || "N/A",
//       email: r[3] || "N/A",
//       department: r[4] || "N/A",
//       resumeLink: r[5] || "",
//       status: r[6] || "Pending",
//     }));

//     await Application.deleteMany({});
//     await Application.insertMany(formattedData);

//     console.log(`✅ Synced ${formattedData.length} applications from Google Sheet.`);
//     res.status(200).json({ message: `✅ Synced ${formattedData.length} records successfully!` });
//   } catch (error) {
//     console.error("❌ Error syncing data:", error.message);
//     res.status(500).json({
//       error: "Failed to sync data from Google Sheet.",
//       details: error.message,
//     });
//   }
// };





// // server/controllers/applicationController.js
// require("dotenv").config();
// const { google } = require("googleapis");
// const nodemailer = require("nodemailer");
// const Application = require("../models/Application");
// const path = require("path");
// const fs = require("fs");

// // ✅ Google Sheet Configuration
// const SHEET_ID = "13pXaU6Wt4HE5EjT4F6AG3hfVRZ0Pm0I8Xjqin7f_Oyw";
// const RANGE = "Form Responses 1!A:G";
// const credentialsPath = path.join(__dirname, "../credentials.json");

// // ✅ Google Auth
// const auth = new google.auth.GoogleAuth({
//   keyFile: credentialsPath,
//   scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
// });

// /**
//  * ✅ Send HTML Email Notification
//  */
// const sendEmailNotification = async (email, name, status, company) => {
//   try {
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     const subject =
//       status === "Shortlisted"
//         ? `🎉 Congratulations ${name}! You’re Shortlisted at ${company}`
//         : `❌ Update on Your Application at ${company}`;

//     // 🎨 Professional HTML Email Styling
//     const message =
//       status === "Shortlisted"
//         ? `
//       <div style="font-family: Arial, sans-serif; background: #f0fdf4; padding: 20px; border-radius: 10px;">
//         <h2 style="color: #16a34a;">🎉 Congratulations, ${name}!</h2>
//         <p>Your application for <b>${company}</b> has been <b>Shortlisted</b>!</p>
//         <p>Our team will contact you with the next steps soon.</p>
//         <a href="https://your-placement-dashboard-link.com" 
//            style="display:inline-block;margin-top:15px;padding:10px 20px;background:#16a34a;color:white;border-radius:6px;text-decoration:none;">
//            View Dashboard
//         </a>
//         <p style="margin-top:20px;">— Placement Cell Team</p>
//       </div>
//       `
//         : `
//       <div style="font-family: Arial, sans-serif; background: #fef2f2; padding: 20px; border-radius: 10px;">
//         <h2 style="color: #dc2626;">❌ Application Update</h2>
//         <p>Hello ${name},</p>
//         <p>We regret to inform you that your application for <b>${company}</b> has been <b>Rejected</b>.</p>
//         <p>Keep learning and applying — more opportunities are on the way!</p>
//         <p style="margin-top:20px;">— Placement Cell Team</p>
//       </div>
//       `;

//     await transporter.sendMail({
//       from: `"Placement Office" <${process.env.EMAIL_USER}>`,
//       to: email,
//       subject,
//       html: message,
//     });

//     console.log(`📧 Email sent to ${email} (${status})`);
//   } catch (err) {
//     console.error("❌ Email sending failed:", err);
//   }
// };

// /**
//  * ✅ Create a new application
//  */
// exports.createApplication = async (req, res) => {
//   try {
//     const { name, rollNo, email, department, company, resumeLink } = req.body;

//     if (!email || !name || !rollNo) {
//       return res.status(400).json({ error: "Name, Roll No, and Email are required." });
//     }

//     const existing = await Application.findOne({ email, company });
//     if (existing) {
//       return res.status(400).json({ error: "Application already exists for this company." });
//     }

//     const newApp = new Application({
//       name,
//       rollNo,
//       email,
//       department,
//       company: company || "N/A",
//       resumeLink: resumeLink || "",
//       status: "Pending",
//     });

//     await newApp.save();
//     res.status(201).json({ message: "✅ Application recorded successfully!", newApp });
//   } catch (err) {
//     console.error("❌ Error while recording application:", err);
//     res.status(500).json({ error: "Internal server error while recording application." });
//   }
// };

// /**
//  * ✅ Get all applications
//  */
// exports.getApplications = async (req, res) => {
//   try {
//     const apps = await Application.find().sort({ createdAt: -1 });
//     res.status(200).json(apps);
//   } catch (err) {
//     console.error("❌ Error fetching applications:", err);
//     res.status(500).json({ error: "Failed to fetch applications." });
//   }
// };

// /**
//  * ✅ Update application status (Shortlist / Reject)
//  */
// exports.updateStatus = async (req, res) => {
//   try {
//     const { email, id, status } = req.body;

//     if (!status) {
//       return res.status(400).json({ error: "Status is required." });
//     }

//     let updatedApp;
//     if (id && id.match(/^[0-9a-fA-F]{24}$/)) {
//       updatedApp = await Application.findByIdAndUpdate(id, { status }, { new: true });
//     } else if (email) {
//       updatedApp = await Application.findOneAndUpdate({ email }, { status }, { new: true });
//     }

//     if (!updatedApp) {
//       return res.status(404).json({ error: "Application not found." });
//     }

//     // ✉️ Send Email Notification
//     await sendEmailNotification(
//       updatedApp.email,
//       updatedApp.name,
//       updatedApp.status,
//       updatedApp.company
//     );

//     res.status(200).json({
//       message: `✅ ${updatedApp.name}'s status updated to ${status} and email sent.`,
//       status: updatedApp.status,
//     });
//   } catch (err) {
//     console.error("❌ Error updating status:", err);
//     res.status(500).json({ error: "Internal server error while updating status." });
//   }
// };

// /**
//  * ✅ Sync Data from Google Sheets
//  */
// exports.syncApplications = async (req, res) => {
//   try {
//     const sheets = google.sheets({ version: "v4", auth: await auth.getClient() });
//     const response = await sheets.spreadsheets.values.get({
//       spreadsheetId: SHEET_ID,
//       range: RANGE,
//     });

//     const rows = response.data.values;
//     if (!rows || rows.length === 0) {
//       return res.status(404).json({ message: "No data found in Google Sheet." });
//     }

//     const formattedData = rows.slice(1).map((r) => ({
//       timestamp: r[0],
//       name: r[1],
//       rollNo: r[2],
//       email: r[3],
//       department: r[4],
//       resumeLink: r[5],
//       status: r[6] || "Pending",
//     }));

//     await Application.deleteMany({});
//     await Application.insertMany(formattedData);
//     res.status(200).json({ message: `✅ Synced ${formattedData.length} records successfully!` });
//   } catch (error) {
//     console.error("❌ Error syncing data:", error);
//     res.status(500).json({ error: "Failed to sync data from Google Sheet." });
//   }
// };







require("dotenv").config();
const { google } = require("googleapis");
const nodemailer = require("nodemailer");
const Application = require("../models/Application");
const path = require("path");

// ✅ Google Sheet Config
const SHEET_ID = "13pXaU6Wt4HE5EjT4F6AG3hfVRZ0Pm0I8Xjqin7f_Oyw";
const RANGE = "Form Responses 1!A:K"; // 👈 Ensure enough columns
const credentialsPath = path.join(__dirname, "../credentials.json");

const auth = new google.auth.GoogleAuth({
  keyFile: credentialsPath,
  scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
});

/* ====================== ✉️ EMAIL NOTIFICATION ====================== */
const sendEmailNotification = async (email, name, status, company) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const subject =
      status === "Shortlisted"
        ? `🎉 Congratulations ${name}! You’re Shortlisted at ${company}`
        : `❌ Update on Your Application at ${company}`;

    const message =
      status === "Shortlisted"
        ? `<div style="font-family:Arial;padding:20px;background:#f0fdf4;border-radius:10px;">
             <h2 style="color:#16a34a;">🎉 Congratulations, ${name}!</h2>
             <p>Your application for <b>${company}</b> has been <b>Shortlisted</b>!</p>
             <p>Our team will contact you soon.</p>
           </div>`
        : `<div style="font-family:Arial;padding:20px;background:#fef2f2;border-radius:10px;">
             <h2 style="color:#dc2626;">❌ Application Update</h2>
             <p>Hello ${name},</p>
             <p>Your application for <b>${company}</b> has been <b>Rejected</b>.</p>
             <p>Keep applying — more opportunities are coming!</p>
           </div>`;

    await transporter.sendMail({
      from: `"Placement Office" <${process.env.EMAIL_USER}>`,
      to: email,
      subject,
      html: message,
    });

    console.log(`📧 Email sent to ${email}`);
  } catch (err) {
    console.error("❌ Email Error:", err);
  }
};

/* ====================== 🟢 CREATE APPLICATION ====================== */
exports.createApplication = async (req, res) => {
  try {
    const { name, rollNo, email, department, company, resumeLink } = req.body;

    if (!email || !name || !rollNo)
      return res.status(400).json({ error: "Name, Roll No & Email required" });

    const exists = await Application.findOne({ email, company });
    if (exists)
      return res.status(400).json({ error: "Already applied for this company." });

    const newApp = new Application({
      name,
      rollNo,
      email,
      department,
      company,
      resumeLink: resumeLink || "",
      status: "Pending",
    });

    await newApp.save();
    res.status(201).json({ message: "✅ Application saved", newApp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

/* ====================== 🟡 SYNC FROM GOOGLE SHEET ====================== */
exports.syncApplications = async (req, res) => {
  try {
    const sheets = google.sheets({ version: "v4", auth: await auth.getClient() });
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range: RANGE,
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0)
      return res.status(404).json({ message: "No data found in sheet." });

    const headers = rows[0];
    const entries = rows.slice(1);

    for (const row of entries) {
      const entry = {};
      headers.forEach((h, i) => (entry[h.trim()] = row[i]));

      const email = (entry["Email id"] || entry["Email Address"] || entry.email || "")
        .trim()
        .toLowerCase();
      if (!email) continue;

      const company =
        (entry["Company"] || entry.company || "infosys").trim().toLowerCase();

      await Application.findOneAndUpdate(
        { email, company },
        {
          $set: {
            name: entry["Full Name"] || entry["Name"] || entry.name || "Student",
            rollNo: entry["Roll Number"] || entry["roll number"] || entry.rollNo || "N/A",
            department: entry["Department"] || "N/A",
            resumeLink: entry["Resume Link"] || "",
            tenthCGPA: entry["10th CGPA"] || "N/A",
            interPercentage: entry["INTERMEDIATE PERCENTAGE"] || "N/A",
            btechCGPA: entry["B.TECH CGPA"] || "N/A",
          },
          $setOnInsert: { status: "Pending" },
        },
        { upsert: true, new: true }
      );
    }

    res.json({ success: true, message: "✅ Synced successfully!" });
  } catch (err) {
    console.error("❌ Sync Error:", err);
    res.status(500).json({ error: "Failed to sync data from Google Sheet." });
  }
};

/* ====================== 🔵 UPDATE STATUS ====================== */
exports.updateStatus = async (req, res) => {
  try {
    const { email, status } = req.body;
    const updated = await Application.findOneAndUpdate(
      { email },
      { status },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: "Application not found" });

    await sendEmailNotification(updated.email, updated.name, updated.status, updated.company);

    res.json({ success: true, message: "Status updated and email sent." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update status" });
  }
};
