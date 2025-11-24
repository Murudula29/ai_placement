// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
//   Legend,
// } from "recharts";
// import "./PlacementAnalytics.css";

// export default function PlacementAnalytics() {
//   const [summary, setSummary] = useState({
//     placed: 0,
//     companies: 0,
//     totalApplied: 0,
//     avgCTC: 0,
//   });
//   const [deptData, setDeptData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // ✅ Detect ngrok or local backend
//   const BASE_URL = window.location.hostname.includes("ngrok-free.dev")
//     ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev"
//     : "http://localhost:5000";

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const [summaryRes, deptRes] = await Promise.all([
//         axios.get(`${BASE_URL}/api/analytics/summary`),
//         axios.get(`${BASE_URL}/api/analytics/department`),
//       ]);
//       setSummary(summaryRes.data || {});
//       setDeptData(deptRes.data || []);
//     } catch (err) {
//       console.error("❌ Error fetching analytics:", err.message);
//       setError("Unable to load analytics data. Please try again later.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="analytics-container">
//       <h2 className="analytics-title">📊 Placement Analytics Dashboard</h2>

//       {loading ? (
//         <p className="loading-text">⏳ Loading Analytics...</p>
//       ) : error ? (
//         <p className="error-text">{error}</p>
//       ) : (
//         <>
//           {/* ================= Summary Cards ================= */}
//           <div className="summary-grid">
//             <div className="summary-card">
//               <p>🎓 Students Placed</p>
//               <h3>{summary.placed || 0}</h3>
//             </div>

//             <div className="summary-card">
//               <p>🏢 Companies Visited</p>
//               <h3>{summary.companies || 0}</h3>
//             </div>

//             <div className="summary-card">
//               <p>🎯 Total Applications</p>
//               <h3>{summary.totalApplied || 0}</h3>
//             </div>

//             <div className="summary-card">
//               <p>💰 Average CTC</p>
//               <h3>{summary.avgCTC || 0} LPA</h3>
//             </div>
//           </div>

//           {/* ================= Department Chart ================= */}
//           <div className="chart-section">
//             <h3 className="chart-title">📈 Department-wise Placement %</h3>
//             {deptData.length === 0 ? (
//               <p className="no-data-text">No department data available yet.</p>
//             ) : (
//               <ResponsiveContainer width="100%" height={300}>
//                 <BarChart
//                   data={deptData}
//                   margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
//                 >
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="department" />
//                   <YAxis />
//                   <Tooltip />
//                   <Legend />
//                   <Bar
//                     dataKey="percent"
//                     fill="#4f46e5"
//                     name="Placement %"
//                     radius={[6, 6, 0, 0]}
//                   />
//                 </BarChart>
//               </ResponsiveContainer>
//             )}
//           </div>

//           {/* ================= Seat Map ================= */}
//           <div className="seatmap-section">
//             <h3 className="seatmap-title">🎟️ Placement Seat Visualization</h3>
//             <p className="seatmap-subtitle">
//               Each filled seat represents a placed student.
//             </p>

//             <div className="seat-grid">
//               {Array.from({ length: 120 }).map((_, i) => {
//                 const filled = i < (summary.placed || 0);
//                 return (
//                   <div
//                     key={i}
//                     className={`seat ${filled ? "occupied" : "available"}`}
//                     title={filled ? "Filled (Placed)" : "Vacant"}
//                   ></div>
//                 );
//               })}
//             </div>

//             <div className="seat-legend">
//               <span className="legend-box filled"></span> Placed&nbsp;&nbsp;
//               <span className="legend-box vacant"></span> Vacant
//             </div>
//           </div>

//           {/* ================= Refresh Button ================= */}
//           <div className="refresh-container">
//             <button onClick={fetchData} className="refresh-btn">
//               🔄 Refresh Analytics
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }







import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import "./PlacementAnalytics.css";

export default function PlacementAnalytics() {
  const [summary, setSummary] = useState({ placed: 0 });
  const [deptData, setDeptData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const BASE_URL = window.location.hostname.includes("ngrok-free.dev")
    ? "https://nonalphabetically-raspy-charmaine.ngrok-free.dev"
    : "http://localhost:5000";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const [summaryRes, deptRes] = await Promise.all([
        axios.get(`${BASE_URL}/api/analytics/summary`),
        axios.get(`${BASE_URL}/api/analytics/department`),
      ]);
      setSummary(summaryRes.data || {});
      setDeptData(deptRes.data || []);
    } catch (err) {
      console.error("❌ Error fetching analytics:", err.message);
      setError("Unable to load analytics data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analytics-container">
      <h2 className="analytics-title">📈 Placement Insights</h2>

      {loading ? (
        <p className="loading-text">⏳ Loading Analytics...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : (
        <>
          {/* ================= Department Chart ================= */}
          <div className="chart-section">
            <h3 className="chart-title">Department-wise Placement %</h3>
            {deptData.length === 0 ? (
              <p className="no-data-text">No department data available yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={deptData}
                  margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="percent"
                    fill="#6366f1"
                    name="Placement %"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* ================= Seat Visualization ================= */}
          <div className="seatmap-section">
            <h3 className="seatmap-title">🎟️ Placement Seat Visualization</h3>
            <p className="seatmap-subtitle">
              Each filled seat represents a <b>Placed</b> or <b>Shortlisted</b> student.
            </p>

            <div className="seat-grid">
              {Array.from({ length: 100 }).map((_, i) => {
                const filled = i < (summary.placed || 0);
                return (
                  <div
                    key={i}
                    className={`seat ${filled ? "occupied" : "available"}`}
                    title={filled ? "Filled (Placed / Shortlisted)" : "Vacant"}
                  ></div>
                );
              })}
            </div>

            <div className="seat-legend">
              <span className="legend-box filled"></span> Filled&nbsp;&nbsp;
              <span className="legend-box vacant"></span> Vacant
            </div>

            <div className="refresh-container">
              <button onClick={fetchData} className="refresh-btn">
                🔄 Refresh Analytics
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
