// // import React from "react";

// // const rows = [
// //   { id: 1, company: "Google", role: "SWE Intern", applied: "Aug 10", status: "Shortlisted" },
// //   { id: 2, company: "TCS", role: "Ninja", applied: "Aug 12", status: "Pending" },
// //   { id: 3, company: "Adobe", role: "Product Intern", applied: "Aug 05", status: "Rejected" },
// //   { id: 4, company: "Infosys", role: "SE", applied: "Aug 01", status: "Selected" },
// // ];

// // // Map status to Tailwind color classes for background and text
// // const statusStyles = {
// //   Pending: "bg-indigo-100 text-indigo-700",
// //   Shortlisted: "bg-green-100 text-green-700",
// //   Rejected: "bg-red-100 text-red-700",
// //   Selected: "bg-indigo-200 text-indigo-800",
// // };

// // export default function JobStatus() {
// //   return (
// //     <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow">
// //       <h3 className="text-2xl font-semibold mb-4 text-indigo-700">Applied Job Status</h3>
// //       <table className="min-w-full divide-y divide-indigo-200 table-auto">
// //         <thead className="bg-indigo-50">
// //           <tr>
// //             <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Company</th>
// //             <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Role</th>
// //             <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Applied On</th>
// //             <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">Status</th>
// //           </tr>
// //         </thead>
// //         <tbody className="divide-y divide-indigo-100">
// //           {rows.map((r, index) => (
// //             <tr key={r.id} className={index % 2 === 0 ? "bg-white" : "bg-indigo-50"}>
// //               <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-900">{r.company}</td>
// //               <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-800">{r.role}</td>
// //               <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-800">{r.applied}</td>
// //               <td className="px-6 py-4 whitespace-nowrap">
// //                 <span
// //                   className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[r.status] || "bg-gray-100 text-gray-700"}`}
// //                 >
// //                   {r.status}
// //                 </span>
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }

// // //=========very imp for overview dashboard===========================
// // const trackerStats = { applications: 12, shortlisted: 3 };
// // localStorage.setItem("trackerStats", JSON.stringify(trackerStats));




// // import React from "react";
// // import { useNavigate } from "react-router-dom";
// // import "./JobListings.css";

// // const companies = [
// //   { id: 1, name: "Google", role: "Software Engineer Intern" },
// //   { id: 2, name: "Microsoft", role: "Data Scientist Intern" },
// //   { id: 3, name: "Amazon", role: "Cloud Engineer" },
// //   { id: 4, name: "Infosys", role: "Systems Engineer" },
// //   { id: 5, name: "TCS", role: "Ninja Developer" },
// //   { id: 6, name: "Adobe", role: "Product Designer" },
// //   { id: 7, name: "Wipro", role: "Full Stack Developer" },
// //   { id: 8, name: "Deloitte", role: "Analyst" },
// //   { id: 9, name: "Accenture", role: "Tech Consultant" },
// //   { id: 10, name: "Zoho", role: "Web Developer" },
// //   { id: 11, name: "Oracle", role: "Database Engineer" },
// //   { id: 12, name: "Cognizant", role: "Quality Engineer" },
// //   { id: 13, name: "IBM", role: "AI Engineer" },
// //   { id: 14, name: "Capgemini", role: "Software Associate" },
// //   { id: 15, name: "Tech Mahindra", role: "Support Engineer" },
// // ];

// // export default function AppliedJobStatus() {
// //   const navigate = useNavigate();

// //   return (
// //     <div className="job-container">
// //       <h2>💼 Applied Job Status</h2>
// //       <p className="subtitle">Click on a company to view job details and apply.</p>

// //       <div className="job-grid">
// //         {companies.map((company) => (
// //           <div
// //             key={company.id}
// //             className="job-card clickable"
// //             onClick={() => navigate(`/student/job/${company.id}`)}
// //           >
// //             <h3>{company.name}</h3>
// //             <p className="role">{company.role}</p>
// //             <button className="view-btn">View Details</button>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }




// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./JobListings.css";

// const companies = [
//   { id: 1, name: "Google", role: "Software Engineer Intern" },
//   { id: 2, name: "Microsoft", role: "Data Scientist Intern" },
//   { id: 3, name: "Amazon", role: "Cloud Engineer" },
//   { id: 4, name: "Infosys", role: "Systems Engineer" },
//   { id: 5, name: "TCS", role: "Ninja Developer" },
//   { id: 6, name: "Adobe", role: "Product Designer" },
//   { id: 7, name: "Wipro", role: "Full Stack Developer" },
//   { id: 8, name: "Deloitte", role: "Analyst" },
//   { id: 9, name: "Accenture", role: "Tech Consultant" },
//   { id: 10, name: "Zoho", role: "Web Developer" },
//   { id: 11, name: "Oracle", role: "Database Engineer" },
//   { id: 12, name: "Cognizant", role: "Quality Engineer" },
//   { id: 13, name: "IBM", role: "AI Engineer" },
//   { id: 14, name: "Capgemini", role: "Software Associate" },
//   { id: 15, name: "Tech Mahindra", role: "Support Engineer" },
// ];

// export default function AppliedJobStatus() {
//   const navigate = useNavigate();
//   const [applications, setApplications] = useState([]);

//   const BASE_URL = "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications";

//   // ✅ Fetch real-time application statuses
//   useEffect(() => {
//     const fetchApplications = async () => {
//       try {
//         const res = await axios.get(BASE_URL);
//         setApplications(res.data);
//       } catch (err) {
//         console.error("❌ Error fetching applications:", err);
//       }
//     };
//     fetchApplications();
//   }, []);

//   // ✅ Helper function to get student’s status by company
//   const getStatus = (companyName) => {
//     const app = applications.find((a) =>
//       a.resumeLink?.toLowerCase().includes(companyName.toLowerCase())
//     );
//     return app ? app.status : "Not Applied";
//   };

//   return (
//     <div className="job-container">
//       <h2>💼 Applied Job Status</h2>
//       <p className="subtitle">Click on a company to view job details and apply.</p>

//       <div className="job-grid">
//         {companies.map((company) => (
//           <div
//             key={company.id}
//             className="job-card clickable"
//             onClick={() => navigate(`/student/job/${company.id}`)}
//           >
//             <h3>{company.name}</h3>
//             <p className="role">{company.role}</p>

//             {/* ✅ Status badge */}
//             <p>
//               <strong>Status:</strong>{" "}
//               <span className={`status ${getStatus(company.name).toLowerCase()}`}>
//                 {getStatus(company.name)}
//               </span>
//             </p>

//             <button className="view-btn">View Details</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }





// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./JobListings.css";

// const companies = [
//   { id: 1, name: "Google", role: "Software Engineer Intern" },
//   { id: 2, name: "Microsoft", role: "Data Scientist Intern" },
//   { id: 3, name: "Amazon", role: "Cloud Engineer" },
//   { id: 4, name: "Infosys", role: "Systems Engineer" },
//   { id: 5, name: "TCS", role: "Ninja Developer" },
//   { id: 6, name: "Adobe", role: "Product Designer" },
//   { id: 7, name: "Wipro", role: "Full Stack Developer" },
//   { id: 8, name: "Deloitte", role: "Analyst" },
//   { id: 9, name: "Accenture", role: "Tech Consultant" },
//   { id: 10, name: "Zoho", role: "Web Developer" },
//   { id: 11, name: "Oracle", role: "Database Engineer" },
//   { id: 12, name: "Cognizant", role: "Quality Engineer" },
//   { id: 13, name: "IBM", role: "AI Engineer" },
//   { id: 14, name: "Capgemini", role: "Software Associate" },
//   { id: 15, name: "Tech Mahindra", role: "Support Engineer" },
// ];

// export default function AppliedJobStatus() {
//   const navigate = useNavigate();
//   const [applications, setApplications] = useState([]);

//   const BASE_URL = "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications";

//   // ✅ Fetch applications safely
//   useEffect(() => {
//     const fetchApplications = async () => {
//       try {
//         const res = await axios.get(BASE_URL);
//         console.log("📦 API Response:", res.data);

//         // Ensure data is always an array
//         if (Array.isArray(res.data)) {
//           setApplications(res.data);
//         } else if (res.data && typeof res.data === "object") {
//           setApplications(Object.values(res.data)); // Convert object to array
//         } else {
//           setApplications([]);
//         }
//       } catch (err) {
//         console.error("❌ Error fetching applications:", err);
//         setApplications([]);
//       }
//     };

//     fetchApplications();
//   }, []);

//   // ✅ Helper: get student's application status
//   const getStatus = (companyName) => {
//     if (!Array.isArray(applications)) return "Not Applied";

//     const app = applications.find((a) =>
//       (a.resumeLink || "").toLowerCase().includes(companyName.toLowerCase())
//     );

//     return app?.status || "Not Applied";
//   };

//   return (
//     <div className="job-container">
//       <h2>💼 Applied Job Status</h2>
//       <p className="subtitle">Click on a company to view job details and apply.</p>

//       <div className="job-grid">
//         {companies.map((company) => (
//           <div
//             key={company.id}
//             className="job-card clickable"
//             onClick={() => navigate(`/student/job/${company.id}`)}
//           >
//             <h3>{company.name}</h3>
//             <p className="role">{company.role}</p>

//             <p>
//               <strong>Status:</strong>{" "}
//               <span className={`status ${getStatus(company.name).toLowerCase().replace(" ", "")}`}>
//                 {getStatus(company.name)}
//               </span>
//             </p>

//             <button className="view-btn">View Details</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }




// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useAuth } from "../../../auth/AuthContext";
// import "./JobListings.css";

// const companies = [
//   { id: 1, name: "Google", role: "Software Engineer Intern" },
//   { id: 2, name: "Microsoft", role: "Data Scientist Intern" },
//   { id: 3, name: "Amazon", role: "Cloud Engineer" },
//   { id: 4, name: "Infosys", role: "Systems Engineer" },
//   { id: 5, name: "TCS", role: "Ninja Developer" },
//   { id: 6, name: "Adobe", role: "Product Designer" },
//   { id: 7, name: "Wipro", role: "Full Stack Developer" },
//   { id: 8, name: "Deloitte", role: "Analyst" },
//   { id: 9, name: "Accenture", role: "Tech Consultant" },
//   { id: 10, name: "Zoho", role: "Web Developer" },
//   { id: 11, name: "Oracle", role: "Database Engineer" },
//   { id: 12, name: "Cognizant", role: "Quality Engineer" },
//   { id: 13, name: "IBM", role: "AI Engineer" },
//   { id: 14, name: "Capgemini", role: "Software Associate" },
//   { id: 15, name: "Tech Mahindra", role: "Support Engineer" },
// ];

// export default function AppliedJobStatus() {
//   const navigate = useNavigate();
//   const { currentUser } = useAuth(); // ✅ Get logged-in student
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const BASE_URL =
//     window.location.hostname.includes("ngrok-free.dev")
//       ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
//       : "http://localhost:5000/api/applications";

//   useEffect(() => {
//     const fetchApplications = async () => {
//       if (!currentUser?.email) return;

//       try {
//         const res = await axios.get(BASE_URL);
//         if (Array.isArray(res.data)) {
//           // ✅ Filter applications belonging to this student
//           const myApps = res.data.filter(
//             (app) => app.email?.toLowerCase() === currentUser.email.toLowerCase()
//           );
//           setApplications(myApps);
//         } else {
//           setApplications([]);
//         }
//       } catch (err) {
//         console.error("❌ Error fetching applications:", err);
//         setApplications([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchApplications();
//   }, [currentUser]);

//   // ✅ Helper: find student's status for a given company
//   const getStatus = (companyName) => {
//     const app = applications.find(
//       (a) => a.company?.toLowerCase() === companyName.toLowerCase()
//     );
//     return app ? app.status : "Not Applied";
//   };

//   return (
//     <div className="job-container">
//       <h2>💼 Applied Job Status</h2>
//       <p className="subtitle">
//         Click on a company to view job details and apply.
//       </p>

//       {loading ? (
//         <p>Loading your applications...</p>
//       ) : (
//         <div className="job-grid">
//           {companies.map((company) => {
//             const status = getStatus(company.name);
//             return (
//               <div
//                 key={company.id}
//                 className={`job-card clickable ${
//                   status !== "Not Applied" ? "applied" : ""
//                 }`}
//                 onClick={() => navigate(`/student/job/${company.id}`)}
//               >
//                 <h3>{company.name}</h3>
//                 <p className="role">{company.role}</p>

//                 <p>
//                   <strong>Status:</strong>{" "}
//                   <span
//                     className={`status ${status.toLowerCase().replace(" ", "")}`}
//                   >
//                     {status}
//                   </span>
//                 </p>

//                 <button className="view-btn">View Details</button>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }





// import React, { useEffect, useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useAuth } from "../../../auth/AuthContext";
// import "./JobListings.css";

// const companies = [
//   { id: 1, name: "Google", role: "Software Engineer Intern" },
//   { id: 2, name: "Microsoft", role: "Data Scientist Intern" },
//   { id: 3, name: "Amazon", role: "Cloud Engineer" },
//   { id: 4, name: "Infosys", role: "Systems Engineer" },
//   { id: 5, name: "TCS", role: "Ninja Developer" },
//   { id: 6, name: "Adobe", role: "Product Designer" },
//   { id: 7, name: "Wipro", role: "Full Stack Developer" },
//   { id: 8, name: "Deloitte", role: "Analyst" },
//   { id: 9, name: "Accenture", role: "Tech Consultant" },
//   { id: 10, name: "Zoho", role: "Web Developer" },
//   { id: 11, name: "Oracle", role: "Database Engineer" },
//   { id: 12, name: "Cognizant", role: "Quality Engineer" },
//   { id: 13, name: "IBM", role: "AI Engineer" },
//   { id: 14, name: "Capgemini", role: "Software Associate" },
//   { id: 15, name: "Tech Mahindra", role: "Support Engineer" },
// ];

// export default function AppliedJobStatus() {
//   const navigate = useNavigate();
//   const { currentUser } = useAuth();
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const pollRef = useRef(null);

//   const BASE_URL =
//     window.location.hostname.includes("ngrok-free.dev")
//       ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
//       : "http://localhost:5000/api/applications";

//   // ✅ Fetch student-specific applications
//   const fetchApplications = async () => {
//     if (!currentUser?.email) return;
//     try {
//       const res = await axios.get(BASE_URL);
//       if (Array.isArray(res.data)) {
//         const myApps = res.data.filter(
//           (app) => app.email?.toLowerCase() === currentUser.email.toLowerCase()
//         );
//         setApplications(myApps);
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
//     if (!currentUser?.email) {
//       setApplications([]);
//       setLoading(false);
//       return;
//     }

//     fetchApplications();
//     pollRef.current = setInterval(fetchApplications, 8000); // refresh every 8s
//     return () => clearInterval(pollRef.current);
//   }, [currentUser?.email]);

//   // ✅ Get latest status for each company
//   const getStatus = (companyName) => {
//     const app = applications.find(
//       (a) =>
//         a.company?.toLowerCase() === companyName.toLowerCase() &&
//         a.email?.toLowerCase() === currentUser?.email?.toLowerCase()
//     );
//     return app ? app.status : "Not Applied";
//   };

//   const getStatusClass = (status) => {
//     switch (status) {
//       case "Shortlisted":
//         return "status shortlisted"; // 🟢 green
//       case "Rejected":
//         return "status rejected"; // 🔴 red
//       case "Pending":
//         return "status pending"; // 🟡 yellow
//       default:
//         return "status notapplied";
//     }
//   };

//   return (
//     <div className="job-container">
//       <h2>💼 Applied Job Status</h2>
//       <p className="subtitle">
//         Click on a company to view job details and apply.
//       </p>

//       {loading ? (
//         <p>Loading your applications...</p>
//       ) : (
//         <div className="job-grid">
//           {companies.map((company) => {
//             const status = getStatus(company.name);
//             return (
//               <div
//                 key={company.id}
//                 className={`job-card clickable ${
//                   status !== "Not Applied" ? "applied" : ""
//                 }`}
//                 onClick={() => navigate(`/student/job/${company.id}`)}
//               >
//                 <h3>{company.name}</h3>
//                 <p className="role">{company.role}</p>

//                 <p>
//                   <strong>Status:</strong>{" "}
//                   <span className={getStatusClass(status)}>{status}</span>
//                 </p>

//                 <button className="view-btn">View Details</button>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }






import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../../auth/AuthContext";
import "./JobListings.css";

const companies = [
  { id: 1, name: "Google", role: "Software Engineer Intern" },
  { id: 2, name: "Microsoft", role: "Data Scientist Intern" },
  { id: 3, name: "Amazon", role: "Cloud Engineer" },
  { id: 4, name: "Infosys", role: "Systems Engineer" },
  { id: 5, name: "TCS", role: "Ninja Developer" },
  { id: 6, name: "Adobe", role: "Product Designer" },
  { id: 7, name: "Wipro", role: "Full Stack Developer" },
  { id: 8, name: "Deloitte", role: "Analyst" },
  { id: 9, name: "Accenture", role: "Tech Consultant" },
  { id: 10, name: "Zoho", role: "Web Developer" },
  { id: 11, name: "Oracle", role: "Database Engineer" },
  { id: 12, name: "Cognizant", role: "Quality Engineer" },
  { id: 13, name: "IBM", role: "AI Engineer" },
  { id: 14, name: "Capgemini", role: "Software Associate" },
  { id: 15, name: "Tech Mahindra", role: "Support Engineer" },
];

export default function AppliedJobStatus() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const pollRef = useRef(null);

  const BASE_URL = window.location.hostname.includes("ngrok-free.dev")
    ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
    : "http://localhost:5000/api/applications";

  // ✅ Fetch all applications
  const fetchApplications = async () => {
    if (!currentUser?.email) return;
    try {
      const res = await axios.get(BASE_URL);
      if (Array.isArray(res.data)) {
        const myApps = res.data.filter(
          (app) => app.email?.toLowerCase() === currentUser.email.toLowerCase()
        );
        setApplications(myApps);
      }
    } catch (err) {
      console.error("❌ Error fetching applications:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Auto-refresh every 8s
  useEffect(() => {
    if (!currentUser?.email) return;
    fetchApplications();
    pollRef.current = setInterval(fetchApplications, 8000);
    return () => clearInterval(pollRef.current);
  }, [currentUser?.email]);

  // ✅ Get application status
  const getStatus = (companyName) => {
    const app = applications.find(
      (a) =>
        a.company?.toLowerCase() === companyName.toLowerCase() &&
        a.email?.toLowerCase() === currentUser?.email?.toLowerCase()
    );
    return app ? app.status : "Not Applied";
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Shortlisted":
        return "status shortlisted";
      case "Rejected":
        return "status rejected";
      case "Pending":
        return "status pending";
      default:
        return "status notapplied";
    }
  };

  // ✅ Handle job click (clear "new" notification)
  const handleJobClick = (company) => {
    navigate(`/student/job/${company.id}`);

    const seenJobs = JSON.parse(localStorage.getItem("seenJobs") || "[]");
    const newJobs = JSON.parse(localStorage.getItem("newJobs") || "[]");

    if (!seenJobs.includes(company.id)) {
      seenJobs.push(company.id);
      localStorage.setItem("seenJobs", JSON.stringify(seenJobs));
    }

    const updatedJobs = newJobs.filter((id) => id !== company.id);
    localStorage.setItem("newJobs", JSON.stringify(updatedJobs));
  };

  return (
    <div className="job-container">
      <h2>💼 Applied Job Status</h2>
      <p className="subtitle">
        Track your applications and stay updated with placement results.
      </p>

      {loading ? (
        <p>Loading your applications...</p>
      ) : (
        <div className="job-grid">
          {companies.map((company) => {
            const status = getStatus(company.name);
            const newJobs = JSON.parse(localStorage.getItem("newJobs") || "[]");
            const showBadge = newJobs.includes(company.id);

            return (
              <div
                key={company.id}
                className={`job-card clickable ${
                  status !== "Not Applied" ? "applied" : ""
                }`}
                onClick={() => handleJobClick(company)}
              >
                {/* 🔔 Notification badge */}
                {showBadge && (
                  <span className="notification-badge">1</span>
                )}

                <h3>{company.name}</h3>
                <p className="role">{company.role}</p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className={getStatusClass(status)}>{status}</span>
                </p>

                <button className="view-btn">View Details</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
