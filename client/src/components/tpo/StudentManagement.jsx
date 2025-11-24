// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const StudentManagement = () => {
//   const [students, setStudents] = useState([]);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/students");
//         setStudents(res.data);
//       } catch (err) {
//         console.error("Error fetching students:", err);
//       }
//     };
//     fetchStudents();
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h2>Student Management</h2>
//       <table className="table table-striped mt-3">
//         <thead>
//           <tr>
//             <th>Roll No</th>
//             <th>Name</th>
//             <th>Department</th>
//             <th>CGPA</th>
//             <th>Email</th>
//             <th>Resume</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map((s) => (
//             <tr key={s._id}>
//               <td>{s.rollno}</td>
//               <td>{s.name}</td>
//               <td>{s.department}</td>
//               <td>{s.cgpa}</td>
//               <td>{s.email}</td>
//               <td>
//                 {s.resumeUrl ? (
//                   <a href={s.resumeUrl} target="_blank" rel="noopener noreferrer">
//                     View Resume
//                   </a>
//                 ) : (
//                   "Not Uploaded"
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default StudentManagement;



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const StudentManagement = () => {
//   const [students, setStudents] = useState([]);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/students");
//         setStudents(res.data);
//       } catch (err) {
//         console.error("Error fetching students:", err);
//       }
//     };
//     fetchStudents();
//   }, []);

//   return (
//     <div className="student-management-container">
//       <div className="student-management-header">
//         <h2>🎓 Student Management Dashboard</h2>
//       </div>

//       <table className="student-table">
//         <thead>
//           <tr>
//             <th>Roll No</th>
//             <th>Name</th>
//             <th>Department</th>
//             <th>CGPA</th>
//             <th>Email</th>
//             <th>Resume Score</th>
//             <th>Missing Skills</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map((s) => (
//             <tr key={s._id}>
//               <td>{s.rollNo}</td>
//               <td>{s.name}</td>
//               <td>{s.department}</td>
//               <td>{s.cgpa}</td>
//               <td>{s.email}</td>
//               <td
//                 style={{
//                   color:
//                     s.readinessScore >= 80
//                       ? "green"
//                       : s.readinessScore >= 60
//                       ? "orange"
//                       : "red",
//                   fontWeight: "bold",
//                 }}
//               >
//                 {s.readinessScore !== null ? `${s.readinessScore}%` : "N/A"}
//               </td>
//               <td>
//                 {s.missingSkills && s.missingSkills.length > 0
//                   ? s.missingSkills.join(", ")
//                   : "None 🎯"}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default StudentManagement;



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./StudentManagement.css"; // ✅ make sure to import the updated CSS

// const StudentManagement = () => {
//   const [students, setStudents] = useState([]);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/students");
//         setStudents(res.data);
//       } catch (err) {
//         console.error("❌ Error fetching students:", err);
//       }
//     };
//     fetchStudents();
//   }, []);

//   return (
//     <div className="student-management-container">
//       <div className="student-management-header">
//         <h2>Student Management Dashboard</h2>
//       </div>

//       <div className="table-container">
//         <table className="student-table">
//           <thead>
//             <tr>
//               <th>Roll No</th>
//               <th>Name</th>
//               <th>Department</th>
//               <th>CGPA</th>
//               <th>Email</th>
//               <th>Resume Score</th>
//               <th>Missing Skills</th>
//             </tr>
//           </thead>

//           <tbody>
//             {students.length > 0 ? (
//               students.map((s) => (
//                 <tr key={s._id}>
//                   <td>{s.rollNo}</td>
//                   <td>{s.name}</td>
//                   <td>{s.department}</td>
//                   <td className="text-center">{s.cgpa}</td>
//                   <td>{s.email}</td>

//                   {/* ✅ Resume Score with color coding */}
//                   <td
//                     className={`resume-score ${
//                       s.readinessScore >= 80
//                         ? "high"
//                         : s.readinessScore >= 60
//                         ? "medium"
//                         : "low"
//                     }`}
//                   >
//                     {s.readinessScore ? `${s.readinessScore}%` : "N/A"}
//                   </td>

//                   {/* ✅ Missing Skills */}
//                   <td
//                     className={`missing-skills ${
//                       s.missingSkills && s.missingSkills.length > 0 ? "" : "none"
//                     }`}
//                   >
//                     {s.missingSkills && s.missingSkills.length > 0
//                       ? s.missingSkills.join(", ")
//                       : "None 🎯"}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="7" className="text-center text-gray-500 py-4">
//                   No student data available.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default StudentManagement;





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./StudentManagement.css";

// const StudentManagement = () => {
//   const [students, setStudents] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [departmentFilter, setDepartmentFilter] = useState("All");
//   const [showTopPerformers, setShowTopPerformers] = useState(false);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/students");
//         setStudents(res.data);
//       } catch (err) {
//         console.error("❌ Error fetching students:", err);
//       }
//     };
//     fetchStudents();
//   }, []);

//   // ✅ Get unique departments for filter dropdown
//   const departments = ["All", ...new Set(students.map((s) => s.department))];

//   // ✅ Filter logic
//   const filteredStudents = students
//     .filter((s) =>
//       [s.name, s.rollNo, s.email]
//         .join(" ")
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase())
//     )
//     .filter((s) =>
//       departmentFilter === "All" ? true : s.department === departmentFilter
//     )
//     .filter((s) => (showTopPerformers ? s.readinessScore >= 80 : true));

//   return (
//     <div className="student-management-container">
//       {/* 🏫 Header */}
//       <div className="student-management-header">
//         <h2>Student Management Dashboard</h2>
//       </div>

//       {/* 🔍 Search and Filters */}
//       <div className="search-bar">
//         <input
//           type="text"
//           placeholder="🔍 Search by name, roll no, or email..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />

//         <select
//           value={departmentFilter}
//           onChange={(e) => setDepartmentFilter(e.target.value)}
//         >
//           {departments.map((dept, i) => (
//             <option key={i} value={dept}>
//               {dept}
//             </option>
//           ))}
//         </select>

//         <button
//           className={`filter-btn ${showTopPerformers ? "active" : ""}`}
//           onClick={() => setShowTopPerformers(!showTopPerformers)}
//         >
//           🏆 {showTopPerformers ? "Showing Top Performers" : "Show Top Performers"}
//         </button>
//       </div>

//       {/* 📋 Table */}
//       <div className="table-container">
//         <table className="student-table">
//           <thead>
//             <tr>
//               <th>Roll No</th>
//               <th>Name</th>
//               <th>Department</th>
//               <th>CGPA</th>
//               <th>Email</th>
//               <th>Resume Score</th>
//               <th>Missing Skills</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredStudents.length > 0 ? (
//               filteredStudents.map((s) => (
//                 <tr key={s._id}>
//                   <td>{s.rollNo}</td>
//                   <td>{s.name}</td>
//                   <td>{s.department}</td>
//                   <td className="text-center">{s.cgpa}</td>
//                   <td>{s.email}</td>

//                   <td
//                     className={`resume-score ${
//                       s.readinessScore >= 80
//                         ? "high"
//                         : s.readinessScore >= 60
//                         ? "medium"
//                         : "low"
//                     }`}
//                   >
//                     {s.readinessScore ? `${s.readinessScore}%` : "N/A"}
//                   </td>

//                   <td
//                     className={`missing-skills ${
//                       s.missingSkills && s.missingSkills.length > 0 ? "" : "none"
//                     }`}
//                   >
//                     {s.missingSkills && s.missingSkills.length > 0
//                       ? s.missingSkills.join(", ")
//                       : "None 🎯"}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="7" className="text-center text-gray-500 py-4">
//                   No matching records found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default StudentManagement;





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./StudentManagement.css";

// const StudentManagement = () => {
//   const [students, setStudents] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [departmentFilter, setDepartmentFilter] = useState("All");
//   const [showTopPerformers, setShowTopPerformers] = useState(false);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/resume/all");
//         setStudents(res.data);
//       } catch (err) {
//         console.error("❌ Error fetching resumes:", err);
//       }
//     };
//     fetchStudents();
//   }, []);

//   // ✅ Get unique departments for filter dropdown
//   const departments = ["All", ...new Set(students.map((s) => s.department))];

//   // ✅ Filter logic
//   const filteredStudents = students
//     .filter((s) =>
//       [s.name, s.rollNo, s.department]
//         .join(" ")
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase())
//     )
//     .filter((s) =>
//       departmentFilter === "All" ? true : s.department === departmentFilter
//     )
//     .filter((s) => (showTopPerformers ? s.readinessScore >= 80 : true));

//   // 📥 Handle Resume Download
//   const handleDownload = (rollNo) => {
//     window.open(`http://localhost:5000/api/resume/download/${rollNo}`, "_blank");
//   };

//   return (
//     <div className="student-management-container">
//       {/* 🏫 Header */}
//       <div className="student-management-header">
//         <h2>Student Management Dashboard</h2>
//       </div>

//       {/* 🔍 Search and Filters */}
//       <div className="search-bar">
//         <input
//           type="text"
//           placeholder="🔍 Search by name, roll no, or department..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />

//         <select
//           value={departmentFilter}
//           onChange={(e) => setDepartmentFilter(e.target.value)}
//         >
//           {departments.map((dept, i) => (
//             <option key={i} value={dept}>
//               {dept}
//             </option>
//           ))}
//         </select>

//         <button
//           className={`filter-btn ${showTopPerformers ? "active" : ""}`}
//           onClick={() => setShowTopPerformers(!showTopPerformers)}
//         >
//           🏆 {showTopPerformers ? "Showing Top Performers" : "Show Top Performers"}
//         </button>
//       </div>

//       {/* 📋 Table */}
//       <div className="table-container">
//         <table className="student-table">
//           <thead>
//             <tr>
//               <th>Roll No</th>
//               <th>Name</th>
//               <th>Department</th>
//               <th>CGPA</th>
//               <th>Resume Score</th>
//               <th>Missing Skills</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredStudents.length > 0 ? (
//               filteredStudents.map((s) => (
//                 <tr key={s._id}>
//                   <td>{s.rollNo}</td>
//                   <td>{s.name}</td>
//                   <td>{s.department}</td>
//                   <td className="text-center">{s.cgpa}</td>

//                   <td
//                     className={`resume-score ${
//                       s.readinessScore >= 80
//                         ? "high"
//                         : s.readinessScore >= 60
//                         ? "medium"
//                         : "low"
//                     }`}
//                   >
//                     {s.readinessScore ? `${s.readinessScore}%` : "N/A"}
//                   </td>

//                   <td
//                     className={`missing-skills ${
//                       s.missingSkills && s.missingSkills.length > 0 ? "" : "none"
//                     }`}
//                   >
//                     {s.missingSkills && s.missingSkills.length > 0
//                       ? s.missingSkills.join(", ")
//                       : "None 🎯"}
//                   </td>

//                   <td>
//                     {s.resumePath ? (
//                       <button
//                         className="download-btn"
//                         onClick={() => handleDownload(s.rollNo)}
//                       >
//                         ⬇️ Download
//                       </button>
//                     ) : (
//                       <span className="no-resume">Not Uploaded</span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="7" className="text-center text-gray-500 py-4">
//                   No matching records found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default StudentManagement;





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./StudentManagement.css";

// const StudentManagement = () => {
//   const [students, setStudents] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [departmentFilter, setDepartmentFilter] = useState("All");
//   const [showTopPerformers, setShowTopPerformers] = useState(false);

//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         // ✅ Fetch from resume collection
//         const res = await axios.get("http://localhost:5000/api/resume/all");
//         setStudents(res.data);
//       } catch (err) {
//         console.error("❌ Error fetching resumes:", err);
//       }
//     };
//     fetchStudents();
//   }, []);

//   // ✅ Predefined department list + dynamic fallback
//   const dbDepartments = [...new Set(students.map((s) => s.department))];
//   const departments = ["All", ...new Set(["CSE", "AIML", "IT", "DS", ...dbDepartments])];

//   // ✅ Filter logic
//   const filteredStudents = students
//     .filter((s) =>
//       [s.name, s.rollNo, s.department]
//         .join(" ")
//         .toLowerCase()
//         .includes(searchTerm.toLowerCase())
//     )
//     .filter((s) =>
//       departmentFilter === "All" ? true : s.department === departmentFilter
//     )
//     .filter((s) => (showTopPerformers ? s.readinessScore >= 80 : true));

//   // 📥 Handle Resume Download
//   const handleDownload = (rollNo) => {
//     window.open(`http://localhost:5000/api/resume/download/${rollNo}`, "_blank");
//   };

//   return (
//     <div className="student-management-container">
//       {/* 🏫 Header */}
//       <div className="student-management-header">
//         <h2>🎓 Student Management Dashboard</h2>
//       </div>

//       {/* 🔍 Search and Filters */}
//       <div className="search-bar">
//         <input
//           type="text"
//           placeholder="🔍 Search by name, roll no, or department..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />

//         <select
//           value={departmentFilter}
//           onChange={(e) => setDepartmentFilter(e.target.value)}
//         >
//           {departments.map((dept, i) => (
//             <option key={i} value={dept}>
//               {dept}
//             </option>
//           ))}
//         </select>

//         <button
//           className={`filter-btn ${showTopPerformers ? "active" : ""}`}
//           onClick={() => setShowTopPerformers(!showTopPerformers)}
//         >
//           🏆 {showTopPerformers ? "Showing Top Performers" : "Show Top Performers"}
//         </button>
//       </div>

//       {/* 📋 Table */}
//       <div className="table-container">
//         <table className="student-table">
//           <thead>
//             <tr>
//               <th>ROLL NO</th>
//               <th>NAME</th>
//               <th>DEPARTMENT</th>
//               <th>CGPA</th>
//               <th>RESUME SCORE</th>
//               <th>MISSING SKILLS</th>
//               <th>ACTIONS</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredStudents.length > 0 ? (
//               filteredStudents.map((s) => (
//                 <tr key={s._id}>
//                   <td>{s.rollNo}</td>
//                   <td>{s.name}</td>
//                   <td>{s.department}</td>
//                   <td className="text-center">{s.cgpa}</td>

//                   <td
//                     className={`resume-score ${
//                       s.readinessScore >= 80
//                         ? "high"
//                         : s.readinessScore >= 60
//                         ? "medium"
//                         : "low"
//                     }`}
//                   >
//                     {s.readinessScore ? `${s.readinessScore}%` : "N/A"}
//                   </td>

//                   <td
//                     className={`missing-skills ${
//                       s.missingSkills && s.missingSkills.length > 0 ? "" : "none"
//                     }`}
//                   >
//                     {s.missingSkills && s.missingSkills.length > 0
//                       ? s.missingSkills.join(", ")
//                       : "None 🎯"}
//                   </td>

//                   <td>
//                     {s.resumePath ? (
//                       <button
//                         className="download-btn"
//                         onClick={() => handleDownload(s.rollNo)}
//                       >
//                         ⬇️ Download
//                       </button>
//                     ) : (
//                       <span className="no-resume">Not Uploaded</span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="7" className="text-center text-gray-500 py-4">
//                   No matching records found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default StudentManagement;




import React, { useEffect, useState } from "react";
import axios from "axios";
import "./StudentManagement.css";

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showTopPerformers, setShowTopPerformers] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/resume/all");
        setStudents(res.data);
      } catch (err) {
        console.error("❌ Error fetching resumes:", err);
      }
    };
    fetchStudents();
  }, []);

  // ✅ Department dropdown: predefined + dynamic fallback
  const dbDepartments = [...new Set(students.map((s) => s.department))];
  const departments = ["All", ...new Set(["CSE", "AIML", "IT", "DS", ...dbDepartments])];

  // ✅ Filter logic
  const filteredStudents = students
    .filter((s) =>
      [s.name, s.rollNo, s.department]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .filter((s) =>
      departmentFilter === "All" ? true : s.department === departmentFilter
    )
    .filter((s) => (showTopPerformers ? s.readinessScore >= 80 : true));

  // 📥 Resume download
  const handleDownload = (rollNo) => {
    window.open(`http://localhost:5000/api/resume/download/${rollNo}`, "_blank");
  };

  return (
    <div className="student-management-container">
      {/* 🏫 Header */}
      <div className="student-management-header">
        <h2>
           <span>Student Management Dashboard</span>
        </h2>
      </div>

      {/* 🔍 Search and Filters */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search by name, roll no, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          {departments.map((dept, i) => (
            <option key={i} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <button
          className={`filter-btn ${showTopPerformers ? "active" : ""}`}
          onClick={() => setShowTopPerformers(!showTopPerformers)}
        >
          🏆 {showTopPerformers ? "Showing Top Performers" : "Show Top Performers"}
        </button>
      </div>

      {/* 📋 Student Table */}
      <div className="table-container">
        <table className="student-table">
          <thead>
            <tr>
              <th>ROLL NO</th>
              <th>NAME</th>
              <th>DEPARTMENT</th>
              <th>CGPA</th>
              <th>RESUME SCORE</th>
              <th>MISSING SKILLS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((s) => (
                <tr key={s._id}>
                  <td>{s.rollNo}</td>
                  <td>{s.name}</td>
                  <td>{s.department}</td>
                  <td className="text-center">{s.cgpa}</td>

                  <td
                    className={`resume-score ${
                      s.readinessScore >= 80
                        ? "high"
                        : s.readinessScore >= 60
                        ? "medium"
                        : "low"
                    }`}
                  >
                    {s.readinessScore ? `${s.readinessScore}%` : "N/A"}
                  </td>

                  <td
                    className={`missing-skills ${
                      s.missingSkills && s.missingSkills.length > 0 ? "" : "none"
                    }`}
                  >
                    {s.missingSkills && s.missingSkills.length > 0
                      ? s.missingSkills.join(", ")
                      : "None 🎯"}
                  </td>

                  <td>
                    {s.resumePath ? (
                      <button
                        className="download-btn"
                        onClick={() => handleDownload(s.rollNo)}
                      >
                        ⬇️ Download
                      </button>
                    ) : (
                      <span className="no-resume">Not Uploaded</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-records">
                  📄 No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentManagement;
