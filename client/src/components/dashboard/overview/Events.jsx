// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../../../auth/AuthContext";

// export default function Events() {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const { currentUser } = useAuth();

//   // ✅ Automatically detect backend (ngrok / localhost)
//   const BASE_URL = window.location.hostname.includes("ngrok-free.dev")
//     ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev"
//     : "http://localhost:5000";

//   // ✅ Default Google Form fallback link
//   const GOOGLE_FORM_LINK =
//     "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header";

//   /* ------------------------------------------------------------------
//      🟢 FETCH EVENTS / JOBS FROM BACKEND
//   ------------------------------------------------------------------ */
//   const fetchEvents = async () => {
//     try {
//       const res = await axios.get(`${BASE_URL}/api/jobs`);
//       const jobs = Array.isArray(res.data) ? res.data : [];

//       const formatted = jobs.map((job) => ({
//         id: job._id,
//         companyName: job.companyName,
//         name: `${job.companyName} – ${job.role}`,
//         date: job.date || "TBD",
//         time: job.time || "N/A",
//         venue: job.location || "Online",
//         description: job.description || "",
//         formLink: job.formLink || GOOGLE_FORM_LINK,
//       }));

//       setEvents(formatted);

//       // 🧠 Handle seen/unseen jobs (optional)
//       const stored = JSON.parse(localStorage.getItem("seenJobs") || "[]");
//       const unseen = formatted.filter((e) => !stored.includes(e.id));
//       if (unseen.length > 0) {
//         const updated = [...stored, ...unseen.map((e) => e.id)];
//         localStorage.setItem("seenJobs", JSON.stringify(updated));
//       }
//     } catch (err) {
//       console.error("❌ Error fetching jobs:", err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   /* ------------------------------------------------------------------
//      🟢 APPLY HANDLER — MongoDB + Google Form Integration
//   ------------------------------------------------------------------ */
//   const handleApply = async (job) => {
//     try {
//       if (!currentUser?.email) {
//         alert("⚠️ Please log in to apply for a job.");
//         return;
//       }

//       // 1️⃣ Record application in MongoDB
//       const response = await axios.post(`${BASE_URL}/api/applications`, {
//         name: currentUser.displayName || "Student",
//         email: currentUser.email,
//         company: job.companyName,
//         department: "CSE",
//         resumeLink: "",
//       });

//       if (response.data.success) {
//         console.log("✅ Application recorded:", response.data.application);
//         alert(`✅ Application for ${job.companyName} recorded successfully!`);
//       } else {
//         alert(response.data.message || "⚠️ Something went wrong!");
//       }

//       // 2️⃣ Open Google Form for further details
//       window.open(job.formLink || GOOGLE_FORM_LINK, "_blank", "noopener,noreferrer");

//     } catch (err) {
//       console.error("❌ Error applying:", err.response?.data || err.message);
//       alert(`❌ Error while applying: ${err.response?.data?.error || err.message}`);
//     }
//   };

//   /* ------------------------------------------------------------------
//      🎨 UI — Upcoming Placement Drives List
//   ------------------------------------------------------------------ */
//   return (
//     <div className="space-y-8 p-6">
//       {/* Header */}
//       <div>
//         <h2 className="text-3xl font-bold text-indigo-700 mb-2">
//           🎯 Upcoming Placement Drives
//         </h2>
//         <p className="text-gray-500">
//           Stay updated with all upcoming placement events and apply directly!
//         </p>
//       </div>

//       {/* Events List */}
//       {loading ? (
//         <p className="text-gray-500">⏳ Loading upcoming events...</p>
//       ) : events.length === 0 ? (
//         <p className="text-gray-500">No upcoming events found.</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {events.map((event) => (
//             <div
//               key={event.id}
//               className="bg-white border border-indigo-100 p-5 rounded-2xl shadow hover:shadow-lg transition"
//             >
//               {/* Job Info */}
//               <div className="mb-3">
//                 <h3 className="text-xl font-semibold text-indigo-800">
//                   {event.name}
//                 </h3>
//                 <p className="text-sm text-gray-600 mt-1">
//                   {event.description}
//                 </p>
//               </div>

//               {/* Job Meta */}
//               <div className="text-sm text-gray-500 space-y-1">
//                 <p>📅 Date: {event.date}</p>
//                 <p>⏰ Time: {event.time}</p>
//                 <p>📍 Venue: {event.venue}</p>
//               </div>

//               {/* Apply Button */}
//               <div className="mt-4 flex justify-between items-center">
//                 <button
//                   onClick={() => handleApply(event)}
//                   className="px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
//                 >
//                   Apply Now
//                 </button>
//                 <span className="text-xs text-gray-400 italic">
//                   Posted recently
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }








import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../auth/AuthContext";
import "./Events.css"; // ✅ Import the custom CSS file

export default function Events() {
  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  // ✅ Automatically detect backend (ngrok / localhost)
  const BASE_URL = window.location.hostname.includes("ngrok-free.dev")
    ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev"
    : "http://localhost:5000";

  // ✅ Default Google Form fallback link
  const GOOGLE_FORM_LINK =
    "https://docs.google.com/forms/d/e/1FAIpQLSe273rbesvQcY2h8jKpKulWWvTixcWw4mL5rhIfe7nW7BePkA/viewform?usp=header";

  /* ------------------------------------------------------------------
     🟢 FETCH JOBS + ANNOUNCEMENTS FROM BACKEND
  ------------------------------------------------------------------ */
  const fetchData = async () => {
    try {
      // Fetch jobs
      const jobRes = await axios.get(`${BASE_URL}/api/jobs`);
      const jobs = Array.isArray(jobRes.data) ? jobRes.data : [];

      const formattedJobs = jobs.map((job) => ({
        id: job._id,
        companyName: job.companyName,
        name: `${job.companyName} – ${job.role}`,
        date: job.date || "TBD",
        time: job.time || "N/A",
        venue: job.location || "Online",
        description: job.description || "",
        formLink: job.formLink || GOOGLE_FORM_LINK,
        type: "job",
      }));

      // Fetch announcements
      const annRes = await axios.get(`${BASE_URL}/api/announcements`);
      const formattedAnnouncements = Array.isArray(annRes.data)
        ? annRes.data.map((a) => ({
            id: a._id,
            text: a.text,
            createdAt: a.createdAt,
            type: "announcement",
          }))
        : [];

      setEvents(formattedJobs);
      setAnnouncements(formattedAnnouncements);
    } catch (err) {
      console.error("❌ Error fetching data:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ------------------------------------------------------------------
     🟢 APPLY HANDLER — MongoDB + Google Form Integration
  ------------------------------------------------------------------ */
  const handleApply = async (job) => {
    try {
      if (!currentUser?.email) {
        alert("⚠️ Please log in to apply for a job.");
        return;
      }

      // 1️⃣ Record application in MongoDB
      const response = await axios.post(`${BASE_URL}/api/applications`, {
        name: currentUser.displayName || "Student",
        email: currentUser.email,
        company: job.companyName,
        department: "CSE",
        resumeLink: "",
      });

      if (response.data.success) {
        alert(`✅ Application for ${job.companyName} recorded successfully!`);
      } else {
        alert(response.data.message || "⚠️ Something went wrong!");
      }

      // 2️⃣ Open Google Form for further details
      window.open(job.formLink || GOOGLE_FORM_LINK, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("❌ Error applying:", err.response?.data || err.message);
      alert(`❌ Error while applying: ${err.response?.data?.error || err.message}`);
    }
  };

  /* ------------------------------------------------------------------
     🎨 UI — Announcements + Upcoming Placement Drives
  ------------------------------------------------------------------ */
  return (
    <div className="events-page">
      {/* ---------------------- Announcements Section ---------------------- */}
      <section className="announcements-container">
        <div className="section-header">
          <h2>📢 Announcements</h2>
          <p>Stay informed about the latest updates and important placement news.</p>
        </div>

        {loading ? (
          <p className="loading">⏳ Loading announcements...</p>
        ) : announcements.length === 0 ? (
          <p className="empty-state">No announcements yet.</p>
        ) : (
          announcements.map((a) => (
            <div key={a.id} className="announcement-card">
              <p>{a.text}</p>
              <small>Posted on {new Date(a.createdAt).toLocaleString()}</small>
            </div>
          ))
        )}
      </section>

      {/* ---------------------- Placement Drives Section ---------------------- */}
      <section className="jobs-section">
        <div className="section-header">
          <h2>🎯 Upcoming Placement Drives</h2>
          <p>Stay updated with all upcoming placement events and apply directly!</p>
        </div>

        {loading ? (
          <p className="loading">⏳ Loading upcoming events...</p>
        ) : events.length === 0 ? (
          <p className="empty-state">No upcoming events found.</p>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <div key={event.id} className="event-card">
                <div>
                  <h3>{event.name}</h3>
                  <p>{event.description}</p>
                  <div className="event-meta">
                    <p>📅 Date: {event.date}</p>
                    <p>⏰ Time: {event.time}</p>
                    <p>📍 Venue: {event.venue}</p>
                  </div>
                </div>

                <div className="event-footer">
                  <button
                    onClick={() => handleApply(event)}
                    className="apply-btn"
                  >
                    Apply Now
                  </button>
                  <span className="posted">Posted recently</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
