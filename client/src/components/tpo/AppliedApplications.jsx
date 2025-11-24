// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./AppliedApplications.css";

// const AppliedApplications = () => {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Fetch applications from backend
//   const fetchApplications = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/applications");
//       setApplications(res.data);
//     } catch (err) {
//       console.error("❌ Error fetching applications:", err);
//     }
//   };

//   // Sync Google Sheet data with MongoDB
//   const handleSync = async () => {
//     try {
//       setLoading(true);
//       await axios.get("http://localhost:5000/api/applications/sync");
//       await fetchApplications();
//       alert("✅ Synced with Google Form successfully!");
//     } catch (err) {
//       console.error("❌ Error syncing applications:", err);
//       alert("⚠️ Failed to sync applications.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   return (
//     <div className="applications-container">
//       <div className="applications-header">
//         <h2>Student Job Applications</h2>
//         <button onClick={handleSync} disabled={loading} className="sync-btn">
//           {loading ? "Syncing..." : "🔄 Sync from Google Form"}
//         </button>
//       </div>

//       <table className="applications-table">
//         <thead>
//           <tr>
//             <th>Timestamp</th>
//             <th>Name</th>
//             <th>Roll No</th>
//             <th>Email</th>
//             <th>Department</th>
//             <th>Job Applied</th>
//           </tr>
//         </thead>
//         <tbody>
//           {applications.length > 0 ? (
//             applications.map((a, i) => (
//               <tr key={i}>
//                 <td>{a.timestamp}</td>
//                 <td>{a.name}</td>
//                 <td>{a.rollNo}</td>
//                 <td>{a.email}</td>
//                 <td>{a.department}</td>
//                 <td>{a.jobApplied}</td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="6" className="no-data">
//                 No applications found. Click "Sync" to fetch from Google Form.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default AppliedApplications;







// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./AppliedApplications.css";

// export default function AppliedApplications() {
//   const [applications, setApplications] = useState([]);
//   const BASE_URL = "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications";

//   // Fetch data
//   const fetchApplications = async () => {
//     const res = await axios.get(BASE_URL);
//     setApplications(res.data);
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   const handleSync = async () => {
//     await axios.get(`${BASE_URL}/sync`);
//     fetchApplications();
//   };

//   const handleStatusChange = async (id, status) => {
//     await axios.put(`${BASE_URL}/${id}`, { status });
//     fetchApplications();
//   };

//   return (
//     <div className="applications-container">
//       <div className="applications-header">
//         <h2>📋 Student Job Applications</h2>
//         <button className="sync-btn" onClick={handleSync}>
//           🔄 Sync from Google Form
//         </button>
//       </div>

//       <table className="applications-table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Roll No</th>
//             <th>Email</th>
//             <th>Department</th>
//             <th>Job</th>
//             <th>Resume</th>
//             <th>Status</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {applications.length ? (
//             applications.map((a) => (
//               <tr key={a._id}>
//                 <td>{a.name}</td>
//                 <td>{a.rollNo}</td>
//                 <td>{a.email}</td>
//                 <td>{a.department}</td>
//                 <td>{a.jobApplied}</td>
//                 <td>
//                   {a.resumeLink ? (
//                     <a href={a.resumeLink} target="_blank" rel="noreferrer">
//                       View
//                     </a>
//                   ) : (
//                     "—"
//                   )}
//                 </td>
//                 <td>
//                   <span className={`status ${a.status.toLowerCase()}`}>
//                     {a.status}
//                   </span>
//                 </td>
//                 <td>
//                   <button
//                     className="btn btn-success btn-sm"
//                     onClick={() => handleStatusChange(a._id, "Shortlisted")}
//                   >
//                     Shortlist
//                   </button>
//                   <button
//                     className="btn btn-danger btn-sm ms-2"
//                     onClick={() => handleStatusChange(a._id, "Rejected")}
//                   >
//                     Reject
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="8" className="text-center">
//                 No applications found.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./AppliedApplications.css";

// export default function AppliedApplications() {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const BASE_URL =
//     "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications";

//   // ✅ Fetch applications (safe array handling)
//   const fetchApplications = async () => {
//     try {
//       const res = await axios.get(BASE_URL);
//       console.log("📦 API Response:", res.data);

//       if (Array.isArray(res.data)) {
//         setApplications(res.data);
//       } else if (res.data && typeof res.data === "object") {
//         setApplications(Object.values(res.data));
//       } else {
//         setApplications([]);
//       }
//     } catch (err) {
//       console.error("❌ Error fetching applications:", err);
//       setApplications([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   // ✅ Sync from Google Form Sheet
//   const handleSync = async () => {
//     try {
//       setLoading(true);
//       await axios.get(`${BASE_URL}/sync`);
//       fetchApplications();
//     } catch (err) {
//       console.error("❌ Error syncing applications:", err);
//     }
//   };

//   // ✅ Update student application status
//   const handleStatusChange = async (id, status) => {
//     try {
//       await axios.put(`${BASE_URL}/${id}`, { status });
//       fetchApplications();
//     } catch (err) {
//       console.error("❌ Error updating status:", err);
//     }
//   };

//   return (
//     <div className="applications-container">
//       <div className="applications-header">
//         <h2>📋 Student Job Applications</h2>
//         <button className="sync-btn" onClick={handleSync}>
//           🔄 Sync from Google Form
//         </button>
//       </div>

//       {loading ? (
//         <p className="no-data">Loading applications...</p>
//       ) : (
//         <table className="applications-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Roll No</th>
//               <th>Email</th>
//               <th>Department</th>
//               <th>Resume</th>
//               <th>Status</th>
//               <th>Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {applications.length > 0 ? (
//               applications.map((a) => (
//                 <tr key={a._id}>
//                   <td>{a.name}</td>
//                   <td>{a.rollNo}</td>
//                   <td>{a.email}</td>
//                   <td>{a.department}</td>
//                   <td>
//                     {a.resumeLink ? (
//                       <a href={a.resumeLink} target="_blank" rel="noreferrer">
//                         View
//                       </a>
//                     ) : (
//                       "—"
//                     )}
//                   </td>
//                   <td>
//                     <span
//                       className={`status-badge ${
//                         (a.status || "Pending").toLowerCase()
//                       }`}
//                     >
//                       {a.status || "Pending"}
//                     </span>
//                   </td>
//                   <td>
//                     <button
//                       className="btn btn-success btn-sm"
//                       onClick={() => handleStatusChange(a._id, "Shortlisted")}
//                     >
//                       Shortlist
//                     </button>
//                     <button
//                       className="btn btn-danger btn-sm ms-2"
//                       onClick={() => handleStatusChange(a._id, "Rejected")}
//                     >
//                       Reject
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="7" className="no-data">
//                   No applications found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./AppliedApplications.css";

// export default function AppliedApplications() {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [syncing, setSyncing] = useState(false);

//   const BASE_URL =
//     window.location.hostname.includes("ngrok-free.dev")
//       ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
//       : "http://localhost:5000/api/applications";

//   // ✅ Fetch applications
//   const fetchApplications = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(BASE_URL);
//       if (Array.isArray(res.data)) setApplications(res.data);
//       else setApplications([]);
//     } catch (err) {
//       console.error("❌ Error fetching applications:", err);
//       setApplications([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   // ✅ Sync from Google Form
//   const handleSync = async () => {
//     try {
//       setSyncing(true);
//       const syncRes = await axios.get(`${BASE_URL}/sync`);
//       alert(syncRes.data.message || "✅ Synced successfully!");
//       await fetchApplications();
//     } catch (err) {
//       console.error("❌ Sync error:", err);
//       alert("❌ Failed to sync data.");
//     } finally {
//       setSyncing(false);
//     }
//   };

//   // ✅ Update status
//   const handleStatusChange = async (id, status) => {
//     try {
//       const res = await axios.put(`${BASE_URL}/${id}`, { status });
//       setApplications((prev) =>
//         prev.map((app) =>
//           app._id === id ? { ...app, status: res.data.status } : app
//         )
//       );
//       alert(`✅ ${res.data.name} marked as ${res.data.status}`);
//     } catch (err) {
//       console.error("❌ Error updating status:", err);
//       alert("Failed to update status.");
//     }
//   };

//   return (
//     <div className="applications-container">
//       <div className="applications-header">
//         <h2>📋 Student Job Applications</h2>
//         <button
//           className={`sync-btn ${syncing ? "disabled" : ""}`}
//           onClick={handleSync}
//           disabled={syncing}
//         >
//           {syncing ? "⏳ Syncing..." : "🔄 Sync from Google Form"}
//         </button>
//       </div>

//       {loading ? (
//         <p className="no-data">⏳ Loading applications...</p>
//       ) : (
//         <div className="table-wrapper">
//           <table className="applications-table">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Roll No</th>
//                 <th>Email</th>
//                 <th>Department</th>
//                 <th>Company</th>
//                 <th>Resume</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {applications.length > 0 ? (
//                 applications.map((a) => (
//                   <tr key={a._id}>
//                     <td>{a.name}</td>
//                     <td>{a.rollNo}</td>
//                     <td>{a.email}</td>
//                     <td>{a.department}</td>
//                     <td>{a.company || "—"}</td>
//                     <td>
//                       {a.resumeLink ? (
//                         <a
//                           href={a.resumeLink}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="resume-link"
//                         >
//                           View
//                         </a>
//                       ) : (
//                         "—"
//                       )}
//                     </td>
//                     <td>
//                       <span className={`status-badge ${(a.status || "Pending").toLowerCase()}`}>
//                         {a.status || "Pending"}
//                       </span>
//                     </td>
//                     <td>
//                       <div className="action-buttons">
//                         <button
//                           className="btn-success"
//                           onClick={() => handleStatusChange(a._id, "Shortlisted")}
//                         >
//                           ✅ Shortlist
//                         </button>
//                         <button
//                           className="btn-danger"
//                           onClick={() => handleStatusChange(a._id, "Rejected")}
//                         >
//                           ❌ Reject
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="no-data">
//                     No applications found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }






// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./AppliedApplications.css";

// export default function AppliedApplications() {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [syncing, setSyncing] = useState(false);

//   const BASE_URL =
//     window.location.hostname.includes("ngrok-free.dev")
//       ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
//       : "http://localhost:5000/api/applications";

//   // ✅ Fetch all applications
//   const fetchApplications = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(BASE_URL);
//       setApplications(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("❌ Error fetching applications:", err);
//       setApplications([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   // ✅ Sync data from Google Form (if available)
//   const handleSync = async () => {
//     try {
//       setSyncing(true);
//       const res = await axios.get(`${BASE_URL}/sync`);
//       alert(res.data.message || "✅ Synced successfully!");
//       fetchApplications();
//     } catch (err) {
//       console.error("❌ Sync error:", err);
//       alert("❌ Failed to sync data.");
//     } finally {
//       setSyncing(false);
//     }
//   };

//   // ✅ Update status (Shortlist / Reject)
//   const handleStatusChange = async (email, newStatus) => {
//     try {
//       const res = await axios.put(`${BASE_URL}/update-status`, {
//         email,
//         status: newStatus,
//       });
//       alert(res.data.message || "✅ Status updated!");

//       // Refresh local data instantly
//       setApplications((prev) =>
//         prev.map((app) =>
//           app.email === email ? { ...app, status: newStatus } : app
//         )
//       );
//     } catch (err) {
//       console.error("❌ Error updating status:", err);
//       alert(err.response?.data?.error || "Failed to update status.");
//     }
//   };

//   return (
//     <div className="applications-container">
//       <div className="applications-header">
//         <h2>📋 Student Job Applications</h2>
//         <button
//           className={`sync-btn ${syncing ? "disabled" : ""}`}
//           onClick={handleSync}
//           disabled={syncing}
//         >
//           {syncing ? "⏳ Syncing..." : "🔄 Sync from Google Form"}
//         </button>
//       </div>

//       {loading ? (
//         <p className="no-data">⏳ Loading applications...</p>
//       ) : (
//         <div className="table-wrapper">
//           <table className="applications-table">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Roll No</th>
//                 <th>Email</th>
//                 <th>Department</th>
//                 <th>Company</th>
//                 <th>Resume</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {applications.length > 0 ? (
//                 applications.map((a) => (
//                   <tr key={a._id}>
//                     <td>{a.name}</td>
//                     <td>{a.rollNo}</td>
//                     <td>{a.email}</td>
//                     <td>{a.department}</td>
//                     <td>{a.company || "—"}</td>
//                     <td>
//                       {a.resumeLink ? (
//                         <a
//                           href={a.resumeLink}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="resume-link"
//                         >
//                           View
//                         </a>
//                       ) : (
//                         "—"
//                       )}
//                     </td>
//                     <td>
//                       <span
//                         className={`status-badge ${
//                           (a.status || "Pending").toLowerCase()
//                         }`}
//                       >
//                         {a.status || "Pending"}
//                       </span>
//                     </td>
//                     <td>
//                       <div className="action-buttons">
//                         <button
//                           className="btn-success"
//                           onClick={() =>
//                             handleStatusChange(a.email, "Shortlisted")
//                           }
//                         >
//                           ✅ Shortlist
//                         </button>
//                         <button
//                           className="btn-danger"
//                           onClick={() =>
//                             handleStatusChange(a.email, "Rejected")
//                           }
//                         >
//                           ❌ Reject
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="no-data">
//                     No applications found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }




// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import "./AppliedApplications.css";

// export default function AppliedApplications() {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [syncing, setSyncing] = useState(false);
//   const [changingEmail, setChangingEmail] = useState(null); // used for transient animation
//   const pollRef = useRef(null);

//   const BASE_URL =
//     window.location.hostname.includes("ngrok-free.dev")
//       ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
//       : "http://localhost:5000/api/applications";

//   const fetchApplications = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(BASE_URL);
//       setApplications(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("❌ Error fetching applications:", err);
//       setApplications([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();

//     // Poll every 10s
//     pollRef.current = setInterval(fetchApplications, 10000);
//     return () => clearInterval(pollRef.current);
//   }, []);

//   const handleSync = async () => {
//     try {
//       setSyncing(true);
//       const res = await axios.get(`${BASE_URL}/sync`);
//       alert(res.data.message || "✅ Synced successfully!");
//       await fetchApplications();
//     } catch (err) {
//       console.error("❌ Sync error:", err);
//       alert("❌ Failed to sync data.");
//     } finally {
//       setSyncing(false);
//     }
//   };

//   // Update status by email (PUT /update-status with { email, status })
//   const handleStatusChange = async (email, newStatus) => {
//     try {
//       // optimistic UI change
//       setApplications((prev) =>
//         prev.map((app) => (app.email === email ? { ...app, status: newStatus } : app))
//       );

//       // mark animation
//       setChangingEmail(email);
//       setTimeout(() => setChangingEmail(null), 2200);

//       const res = await axios.put(`${BASE_URL}/update-status`, { email, status: newStatus });
//       alert(res.data.message || "✅ Status updated!");
//       // re-fetch to ensure fresh data and consistency
//       await fetchApplications();
//     } catch (err) {
//       console.error("❌ Error updating status:", err);
//       alert(err.response?.data?.error || "Failed to update status.");
//       // revert on failure by re-fetching
//       await fetchApplications();
//     }
//   };

//   return (
//     <div className="applications-container">
//       <div className="applications-header">
//         <h2>📋 Student Job Applications</h2>
//         <button
//           className={`sync-btn ${syncing ? "disabled" : ""}`}
//           onClick={handleSync}
//           disabled={syncing}
//         >
//           {syncing ? "⏳ Syncing..." : "🔄 Sync from Google Form"}
//         </button>
//       </div>

//       {loading ? (
//         <p className="no-data">⏳ Loading applications...</p>
//       ) : (
//         <div className="table-wrapper">
//           <table className="applications-table">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Roll No</th>
//                 <th>Email</th>
//                 <th>Department</th>
//                 <th>Company</th>
//                 <th>Resume</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {applications.length > 0 ? (
//                 applications.map((a) => (
//                   <tr
//                     key={a._id}
//                     className={changingEmail === a.email ? "row-updated" : ""}
//                   >
//                     <td>{a.name}</td>
//                     <td>{a.rollNo}</td>
//                     <td>{a.email}</td>
//                     <td>{a.department}</td>
//                     <td>{a.company || "—"}</td>
//                     <td>
//                       {a.resumeLink ? (
//                         <a
//                           href={a.resumeLink}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="resume-link"
//                         >
//                           View
//                         </a>
//                       ) : (
//                         "—"
//                       )}
//                     </td>
//                     <td>
//                       <span
//                         className={`status-badge ${
//                           (a.status || "Pending").toLowerCase()
//                         } ${changingEmail === a.email ? "status-change" : ""}`}
//                       >
//                         {a.status || "Pending"}
//                       </span>
//                     </td>
//                     <td>
//                       <div className="action-buttons">
//                         <button
//                           className="btn-success"
//                           onClick={() => handleStatusChange(a.email, "Shortlisted")}
//                         >
//                           ✅ Shortlist
//                         </button>
//                         <button
//                           className="btn-danger"
//                           onClick={() => handleStatusChange(a.email, "Rejected")}
//                         >
//                           ❌ Reject
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="no-data">
//                     No applications found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }







// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import "./AppliedApplications.css";

// export default function AppliedApplications() {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [syncing, setSyncing] = useState(false);
//   const [changingEmail, setChangingEmail] = useState(null);
//   const pollRef = useRef(null);

//   const BASE_URL =
//     window.location.hostname.includes("ngrok-free.dev")
//       ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
//       : "http://localhost:5000/api/applications";

//   // ✅ Fetch all applications
//   const fetchApplications = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(BASE_URL);
//       setApplications(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.error("❌ Error fetching applications:", err);
//       setApplications([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Initial fetch + polling
//   useEffect(() => {
//     fetchApplications();
//     pollRef.current = setInterval(fetchApplications, 10000);
//     return () => clearInterval(pollRef.current);
//   }, []);

//   // ✅ Protect sync: keep existing Shortlisted/Rejected statuses
//   const handleSync = async () => {
//     try {
//       setSyncing(true);
//       const res = await axios.get(`${BASE_URL}/sync`);
//       const syncedData = Array.isArray(res.data.data) ? res.data.data : [];

//       // Preserve updated statuses before replacing
//       const merged = syncedData.map((item) => {
//         const existing = applications.find((a) => a.email === item.email);
//         if (existing && existing.status && existing.status !== "Pending") {
//           return { ...item, status: existing.status };
//         }
//         return item;
//       });

//       setApplications(merged);
//       alert(res.data.message || "✅ Synced successfully!");
//     } catch (err) {
//       console.error("❌ Sync error:", err);
//       alert("❌ Failed to sync data.");
//     } finally {
//       setSyncing(false);
//     }
//   };

//   // ✅ Update status in DB and UI
//   const handleStatusChange = async (email, newStatus) => {
//     try {
//       // Instant UI feedback
//       setApplications((prev) =>
//         prev.map((app) =>
//           app.email === email ? { ...app, status: newStatus } : app
//         )
//       );
//       setChangingEmail(email);
//       setTimeout(() => setChangingEmail(null), 2000);

//       // Update DB
//       const res = await axios.put(`${BASE_URL}/update-status`, {
//         email,
//         status: newStatus,
//       });

//       if (!res.data.success) {
//         throw new Error(res.data.error || "Failed to update status");
//       }

//       console.log(`✅ ${email} marked as ${newStatus}`);
//     } catch (err) {
//       console.error("❌ Error updating status:", err);
//       alert("Failed to update status. Please try again.");
//       // Revert UI by re-fetching
//       await fetchApplications();
//     }
//   };

//   return (
//     <div className="applications-container">
//       <div className="applications-header">
//         <h2>📋 Student Job Applications</h2>
//         <button
//           className={`sync-btn ${syncing ? "disabled" : ""}`}
//           onClick={handleSync}
//           disabled={syncing}
//         >
//           {syncing ? "⏳ Syncing..." : "🔄 Sync from Google Form"}
//         </button>
//       </div>

//       {loading ? (
//         <p className="no-data">⏳ Loading applications...</p>
//       ) : (
//         <div className="table-wrapper">
//           <table className="applications-table">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Roll No</th>
//                 <th>Email</th>
//                 <th>Department</th>
//                 <th>Company</th>
//                 <th>Resume</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {applications.length > 0 ? (
//                 applications.map((a) => (
//                   <tr
//                     key={a._id}
//                     className={changingEmail === a.email ? "row-updated" : ""}
//                   >
//                     <td>{a.name}</td>
//                     <td>{a.rollNo}</td>
//                     <td>{a.email}</td>
//                     <td>{a.department}</td>
//                     <td>{a.company || "—"}</td>
//                     <td>
//                       {a.resumeLink ? (
//                         <a
//                           href={a.resumeLink}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="resume-link"
//                         >
//                           View
//                         </a>
//                       ) : (
//                         "—"
//                       )}
//                     </td>
//                     <td>
//                       <span
//                         className={`status-badge ${
//                           (a.status || "Pending").toLowerCase()
//                         } ${changingEmail === a.email ? "status-change" : ""}`}
//                       >
//                         {a.status || "Pending"}
//                       </span>
//                     </td>
//                     <td>
//                       <div className="action-buttons">
//                         <button
//                           className="btn-success"
//                           onClick={() =>
//                             handleStatusChange(a.email, "Shortlisted")
//                           }
//                         >
//                           ✅ Shortlist
//                         </button>
//                         <button
//                           className="btn-danger"
//                           onClick={() =>
//                             handleStatusChange(a.email, "Rejected")
//                           }
//                         >
//                           ❌ Reject
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="no-data">
//                     No applications found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }







// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import "./AppliedApplications.css";

// export default function AppliedApplications() {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [syncing, setSyncing] = useState(false);
//   const [changingEmail, setChangingEmail] = useState(null);
//   const pollRef = useRef(null);

//   // ✅ Detect correct backend
//   const BASE_URL =
//     window.location.hostname.includes("ngrok-free.dev")
//       ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
//       : "http://localhost:5000/api/applications";

//   // ✅ Fetch all applications
//   const fetchApplications = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(BASE_URL);
//       const cleanData = Array.isArray(res.data)
//         ? res.data.filter((a) => a.email && a.status)
//         : [];
//       const sorted = cleanData.sort(
//         (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
//       );
//       setApplications(sorted);
//     } catch (err) {
//       console.error("❌ Error fetching applications:", err);
//       setApplications([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//     pollRef.current = setInterval(fetchApplications, 10000);
//     return () => clearInterval(pollRef.current);
//   }, []);

//   // ✅ Sync from Google Form
//   const handleSync = async () => {
//     try {
//       setSyncing(true);
//       const res = await axios.get(`${BASE_URL}/sync`);
//       alert(res.data.message || "✅ Synced successfully!");
//       await fetchApplications();
//     } catch (err) {
//       console.error("❌ Sync error:", err);
//       alert("❌ Failed to sync data.");
//     } finally {
//       setSyncing(false);
//     }
//   };

//   // ✅ Update status (Shortlist / Reject)
//   const handleStatusChange = async (email, newStatus, company) => {
//     try {
//       if (!email || !company) {
//         alert("Missing email or company — cannot update status.");
//         return;
//       }

//       setChangingEmail(email);

//       console.log("📤 Sending update request:", { email, status: newStatus, company });

//       const res = await axios.put(`${BASE_URL}/update-status`, {
//         email,
//         status: newStatus,
//         company, // ✅ must include this!
//       });

//       if (!res.data.success)
//         throw new Error(res.data.error || "Failed to update.");

//       // ✅ Update UI instantly
//       setApplications((prev) =>
//         prev.map((a) =>
//           a.email === email && a.company === company
//             ? { ...a, status: newStatus }
//             : a
//         )
//       );

//       alert(`✅ ${email} (${company}) marked as ${newStatus}. Mail sent successfully!`);
//     } catch (err) {
//       console.error("❌ Error updating status:", err);
//       alert("Failed to update status. Please retry.");
//       await fetchApplications();
//     } finally {
//       setChangingEmail(null);
//     }
//   };

//   return (
//     <div className="applications-container">
//       <div className="applications-header">
//         <h2>📋 Student Job Applications</h2>
//         <button
//           className={`sync-btn ${syncing ? "disabled" : ""}`}
//           onClick={handleSync}
//           disabled={syncing}
//         >
//           {syncing ? "⏳ Syncing..." : "🔄 Sync from Google Form"}
//         </button>
//       </div>

//       {loading ? (
//         <p className="no-data">⏳ Loading applications...</p>
//       ) : (
//         <div className="table-wrapper">
//           <table className="applications-table">
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Roll No</th>
//                 <th>Email</th>
//                 <th>Department</th>
//                 <th>Company</th>
//                 <th>Resume</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {applications.length > 0 ? (
//                 applications.map((a) => (
//                   <tr
//                     key={a._id}
//                     className={changingEmail === a.email ? "row-updated" : ""}
//                   >
//                     <td>{a.name}</td>
//                     <td>{a.rollNo}</td>
//                     <td>{a.email}</td>
//                     <td>{a.department}</td>
//                     <td>{a.company || "—"}</td>
//                     <td>
//                       {a.resumeLink ? (
//                         <a
//                           href={a.resumeLink}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="resume-link"
//                         >
//                           View
//                         </a>
//                       ) : (
//                         "—"
//                       )}
//                     </td>
//                     <td>
//                       <span
//                         className={`status-badge ${(a.status || "Pending").toLowerCase()} ${
//                           changingEmail === a.email ? "status-change" : ""
//                         }`}
//                       >
//                         {a.status || "Pending"}
//                       </span>
//                     </td>
//                     <td>
//                       <div className="action-buttons">
//                         <button
//                           className="btn-success"
//                           disabled={changingEmail === a.email}
//                           onClick={() =>
//                             handleStatusChange(a.email, "Shortlisted", a.company)
//                           }
//                         >
//                           ✅ Shortlist
//                         </button>
//                         <button
//                           className="btn-danger"
//                           disabled={changingEmail === a.email}
//                           onClick={() =>
//                             handleStatusChange(a.email, "Rejected", a.company)
//                           }
//                         >
//                           ❌ Reject
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="8" className="no-data">
//                     No applications found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }








import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./AppliedApplications.css";

export default function AppliedApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [changingEmail, setChangingEmail] = useState(null);
  const pollRef = useRef(null);

  // ✅ Detect correct backend
  const BASE_URL =
    window.location.hostname.includes("ngrok-free.dev")
      ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
      : "http://localhost:5000/api/applications";

  // ✅ Fetch all applications
  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await axios.get(BASE_URL);
      const cleanData = Array.isArray(res.data)
        ? res.data.filter((a) => a.email && a.status)
        : [];
      const sorted = cleanData.sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
      );
      setApplications(sorted);
    } catch (err) {
      console.error("❌ Error fetching applications:", err);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
    pollRef.current = setInterval(fetchApplications, 10000);
    return () => clearInterval(pollRef.current);
  }, []);

  // ✅ Sync from Google Form
  const handleSync = async () => {
    try {
      setSyncing(true);
      const res = await axios.get(`${BASE_URL}/sync`);
      alert(res.data.message || "✅ Synced successfully!");
      await fetchApplications();
    } catch (err) {
      console.error("❌ Sync error:", err);
      alert("❌ Failed to sync data.");
    } finally {
      setSyncing(false);
    }
  };

  // ✅ Update status (Shortlist / Reject)
  const handleStatusChange = async (email, newStatus, company) => {
    try {
      if (!email || !company) {
        alert("Missing email or company — cannot update status.");
        return;
      }

      setChangingEmail(email);
      const res = await axios.put(`${BASE_URL}/update-status`, {
        email,
        status: newStatus,
        company,
      });

      if (!res.data.success)
        throw new Error(res.data.error || "Failed to update.");

      setApplications((prev) =>
        prev.map((a) =>
          a.email === email && a.company === company
            ? { ...a, status: newStatus }
            : a
        )
      );

      alert(`✅ ${email} (${company}) marked as ${newStatus}. Mail sent successfully!`);
    } catch (err) {
      console.error("❌ Error updating status:", err);
      alert("Failed to update status. Please retry.");
      await fetchApplications();
    } finally {
      setChangingEmail(null);
    }
  };

  return (
    <div className="applications-container">
      <div className="applications-header">
        <h2>📋 Student Job Applications</h2>
        <button
          className={`sync-btn ${syncing ? "disabled" : ""}`}
          onClick={handleSync}
          disabled={syncing}
        >
          {syncing ? "⏳ Syncing..." : "🔄 Sync from Google Form"}
        </button>
      </div>

      {loading ? (
        <p className="no-data">⏳ Loading applications...</p>
      ) : (
        <div className="table-wrapper">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Email</th>
                <th>Department</th>
                <th>10th CGPA</th>
                <th>Intermediate %</th>
                <th>B.Tech CGPA</th>
                <th>Company</th>
                <th>Resume</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length > 0 ? (
                applications.map((a) => (
                  <tr
                    key={a._id}
                    className={changingEmail === a.email ? "row-updated" : ""}
                  >
                    <td>{a.name}</td>
                    <td>{a.rollNo}</td>
                    <td>{a.email}</td>
                    <td>{a.department}</td>
                    <td>{a.tenthCGPA || "—"}</td>
                    <td>{a.interPercentage || "—"}</td>
                    <td>{a.btechCGPA || "—"}</td>
                    <td>{a.company || "—"}</td>
                    <td>
                      {a.resumeLink ? (
                        <a
                          href={a.resumeLink}
                          target="_blank"
                          rel="noreferrer"
                          className="resume-link"
                        >
                          View
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${(a.status || "Pending").toLowerCase()} ${
                          changingEmail === a.email ? "status-change" : ""
                        }`}
                      >
                        {a.status || "Pending"}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-success"
                          disabled={changingEmail === a.email}
                          onClick={() =>
                            handleStatusChange(a.email, "Shortlisted", a.company)
                          }
                        >
                          ✅ Shortlist
                        </button>
                        <button
                          className="btn-danger"
                          disabled={changingEmail === a.email}
                          onClick={() =>
                            handleStatusChange(a.email, "Rejected", a.company)
                          }
                        >
                          ❌ Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="11" className="no-data">
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
