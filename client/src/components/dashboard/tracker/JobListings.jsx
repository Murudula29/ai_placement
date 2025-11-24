// import React from "react";
// import { useParams, Link } from "react-router-dom";
// import "./JobListings.css";

// const jobDetails = {
//   1: {
//     company: "Google",
//     role: "Software Engineer Intern",
//     ctc: "45 LPA",
//     stipend: "₹1,00,000/month",
//     eligibility: "CGPA ≥ 8.0, CSE/IT only",
//     jd: "Work on scalable backend systems, AI APIs, and cloud solutions with mentorship from senior engineers.",
//     formLink:
//       "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
//   },
//   2: {
//     company: "Microsoft",
//     role: "Data Scientist Intern",
//     ctc: "40 LPA",
//     stipend: "₹90,000/month",
//     eligibility: "CGPA ≥ 8.5, all branches eligible",
//     jd: "Develop data-driven insights and predictive models for large-scale enterprise systems.",
//     formLink:
//       "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
//   },
//   3: {
//     company: "Amazon",
//     role: "Cloud Engineer",
//     ctc: "32 LPA",
//     stipend: "₹85,000/month",
//     eligibility: "CGPA ≥ 7.5, CSE/IT/EEE",
//     jd: "Design, maintain and optimize cloud-based systems and services on AWS.",
//     formLink:
//       "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
//   },
//   4: {
//     company: "Infosys",
//     role: "Systems Engineer",
//     ctc: "6 LPA",
//     stipend: "₹25,000/month",
//     eligibility: "CGPA ≥ 6.5, all branches",
//     jd: "Work on enterprise software and consulting services for clients.",
//     formLink:
//       "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
//   },
//   5: {
//     company: "TCS",
//     role: "Ninja Developer",
//     ctc: "5 LPA",
//     stipend: "₹20,000/month",
//     eligibility: "CGPA ≥ 6.0, all branches",
//     jd: "Develop and test business logic for client-based projects.",
//     formLink:
//       "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
//   },
// };

// export default function JobListings() {
//   const { id } = useParams();
//   const job = jobDetails[id];

//   if (!job)
//     return (
//       <div className="job-container">
//         <h2>Job Details</h2>
//         <p>❌ Job not found.</p>
//         <Link to="/student/applied-status" className="back-btn">
//           ← Back to Job List
//         </Link>
//       </div>
//     );

//   return (
//     <div className="job-details-container">
//       <h2 className="company-name">{job.company}</h2>
//       <div className="job-info">
//         <p>
//           <strong>Role:</strong> {job.role}
//         </p>
//         <p>
//           <strong>CTC:</strong> {job.ctc}
//         </p>
//         <p>
//           <strong>Stipend:</strong> {job.stipend}
//         </p>
//         <p>
//           <strong>Eligibility Criteria:</strong> {job.eligibility}
//         </p>
//         <p>
//           <strong>Job Description:</strong> {job.jd}
//         </p>
//       </div>

//       <div className="actions">
//         {/* ✅ Google Form Application Link */}
//         <a
//           href={job.formLink}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="apply-btn"
//         >
//           📝 Apply via Google Form
//         </a>

//         <Link to="/student/applied-status" className="back-btn">
//           ← Back to Job List
//         </Link>
//       </div>
//     </div>
//   );
// }




import React from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../../auth/AuthContext";
import "./JobListings.css";

const jobDetails = {
  1: {
    company: "Google",
    role: "Software Engineer Intern",
    ctc: "45 LPA",
    stipend: "₹1,00,000/month",
    eligibility: "CGPA ≥ 8.0, CSE/IT only",
    jd: "Work on scalable backend systems, AI APIs, and cloud solutions with mentorship from senior engineers.",
    formLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
  },
  2: {
    company: "Microsoft",
    role: "Data Scientist Intern",
    ctc: "40 LPA",
    stipend: "₹90,000/month",
    eligibility: "CGPA ≥ 8.5, all branches eligible",
    jd: "Develop data-driven insights and predictive models for large-scale enterprise systems.",
    formLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
  },
  3: {
    company: "Amazon",
    role: "Cloud Engineer",
    ctc: "32 LPA",
    stipend: "₹85,000/month",
    eligibility: "CGPA ≥ 7.5, CSE/IT/EEE",
    jd: "Design, maintain and optimize cloud-based systems and services on AWS.",
    formLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
  },
  4: {
    company: "Infosys",
    role: "Systems Engineer",
    ctc: "6 LPA",
    stipend: "₹25,000/month",
    eligibility: "CGPA ≥ 6.5, all branches",
    jd: "Work on enterprise software and consulting services for clients.",
    formLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
  },
  5: {
    company: "TCS",
    role: "Ninja Developer",
    ctc: "5 LPA",
    stipend: "₹20,000/month",
    eligibility: "CGPA ≥ 6.0, all branches",
    jd: "Develop and test business logic for client-based projects.",
    formLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header",
  },
};

export default function JobListings() {
  const { id } = useParams();
  const job = jobDetails[id];
  const { currentUser } = useAuth();

  // ✅ Backend URL
  const BASE_URL =
    window.location.hostname.includes("ngrok-free.dev")
      ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev/api/applications"
      : "http://localhost:5000/api/applications";

  // ✅ Handle Application Record
  const handleApply = async () => {
    if (!currentUser) {
      alert("⚠️ Please log in to apply.");
      return;
    }

    try {
      await axios.post(BASE_URL, {
        name: currentUser.displayName || "Unnamed Student",
        email: currentUser.email,
        department: "CSE", // Optional — can be stored in profile later
        rollNo: "N/A", // Optional — if roll number not in auth
        resumeLink: "https://example.com/resume.pdf", // Replace with dynamic resume link if stored
        company: job.company,
        status: "Pending",
      });

      alert(`✅ Application recorded for ${job.company}!`);
      window.open(job.formLink, "_blank"); // Opens Google Form
    } catch (err) {
      console.error("❌ Error recording application:", err);
      alert("Error while recording your application.");
    }
  };

  if (!job)
    return (
      <div className="job-container">
        <h2>Job Details</h2>
        <p>❌ Job not found.</p>
        <Link to="/student/applied-status" className="back-btn">
          ← Back to Job List
        </Link>
      </div>
    );

  return (
    <div className="job-details-container">
      <h2 className="company-name">{job.company}</h2>

      <div className="job-info">
        <p><strong>Role:</strong> {job.role}</p>
        <p><strong>CTC:</strong> {job.ctc}</p>
        <p><strong>Stipend:</strong> {job.stipend}</p>
        <p><strong>Eligibility:</strong> {job.eligibility}</p>
        <p><strong>Job Description:</strong> {job.jd}</p>
      </div>

      <div className="actions">
        {/* ✅ Apply via Google Form + Record in DB */}
        <button className="apply-btn" onClick={handleApply}>
          📝 Apply via Google Form
        </button>

        <Link to="/student/applied-status" className="back-btn">
          ← Back to Job List
        </Link>
      </div>
    </div>
  );
}
