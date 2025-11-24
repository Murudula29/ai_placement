// import React from "react";

// export default function TPODashboard() {
//   return <div className="container py-5">TPO Dashboard (Work in progress)</div>;
// }




// import React, { useState, useEffect } from "react";
// import StudentManagement from "../../components/tpo/StudentManagement";
// import Announcements from "../../components/tpo/Announcements";
// import CompanyJobs from "../../components/tpo/CompanyJobs";
// import SummaryReports from "../../components/tpo/SummaryReports";
// import PlacementAnalytics from "../../components/tpo/PlacementAnalytics";

// const MENU = [
//   { key: "Student Management", label: "Student Management", icon: "🎓" },
//   { key: "Announcements", label: "Announcements", icon: "📢" },
//   { key: "Company Jobs", label: "Company Jobs", icon: "🏢" },
//   { key: "Summary Reports", label: "Summary Reports", icon: "📈" },
//   { key: "Placement Analytics", label: "Placement Analytics", icon: "📊" },
// ];

// export default function TPODashboard() {
//   const [tab, setTab] = useState("Student Management");

//   useEffect(() => {
//     document.title = "TPO Dashboard | Placement Plaza";
//   }, []);

//   const renderTab = () => {
//     switch (tab) {
//       case "Student Management":
//         return <StudentManagement />;
//       case "Announcements":
//         return <Announcements />;
//       case "Company Jobs":
//         return <CompanyJobs />;
//       case "Summary Reports":
//         return <SummaryReports />;
//       case "Placement Analytics":
//         return <PlacementAnalytics />;
//       default:
//         return <StudentManagement />;
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white/70 backdrop-blur-lg border-r border-gray-200 hidden md:flex flex-col p-4 shadow-lg">
//         <div className="text-2xl font-bold text-indigo-600 mb-6">
//           TPO Dashboard
//         </div>

//         <nav className="space-y-2">
//           {MENU.map((m) => (
//             <button
//               key={m.key}
//               onClick={() => setTab(m.key)}
//               className={`flex items-center gap-3 px-4 py-2 w-full text-left rounded-xl transition-all ${
//                 tab === m.key
//                   ? "bg-indigo-600 text-white shadow-md"
//                   : "text-gray-700 hover:bg-indigo-50"
//               }`}
//             >
//               <span className="text-xl">{m.icon}</span>
//               {m.label}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       {/* Main content */}
//       <main className="flex-1 p-6">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-8">
//           <span className="px-4 py-1 bg-indigo-100 text-indigo-700 font-medium rounded-full">
//             🧭 Training & Placement Officer Panel
//           </span>

//           <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-md">
//             <div className="w-12 h-12 bg-indigo-500 text-white flex items-center justify-center rounded-full font-bold">
//               TPO
//             </div>
//             <div>
//               <div className="font-semibold">Officer</div>
//               <div className="text-sm text-gray-500">Admin · Recurse</div>
//             </div>
//             <button className="ml-4 px-3 py-1 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition">
//               Manage
//             </button>
//           </div>
//         </div>

//         {/* Dynamic content */}
//         <div className="bg-white p-6 rounded-2xl shadow-lg">{renderTab()}</div>
//       </main>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";

// ✅ Import TPO Components
import StudentManagement from "../../components/tpo/StudentManagement";
import Announcements from "../../components/tpo/Announcements";
import CompanyJobs from "../../components/tpo/CompanyJobs";
import SummaryReports from "../../components/tpo/SummaryReports";
import PlacementAnalytics from "../../components/tpo/PlacementAnalytics";
import AppliedApplications from "../../components/tpo/AppliedApplications"; // ✅ Handles Google Form data

// ✅ Sidebar menu items
const MENU = [
  { key: "Student Management", label: "Student Management", icon: "🎓" },
  { key: "Applied Applications", label: "Applied Applications", icon: "📋" },
  { key: "Company Jobs", label: "Company Jobs", icon: "🏢" },
  { key: "Announcements", label: "Announcements", icon: "📢" },
  { key: "Summary Reports", label: "Summary Reports", icon: "📈" },
  { key: "Placement Analytics", label: "Placement Analytics", icon: "📊" },
];

export default function TPODashboard() {
  const [tab, setTab] = useState("Student Management");

  useEffect(() => {
    document.title = "TPO Dashboard | Placement Plaza";
  }, []);

  useEffect(() => {
    console.log(`🧭 Active Tab: ${tab}`);
  }, [tab]);

  // ✅ Component rendering logic
  const renderTab = () => {
    switch (tab) {
      case "Student Management":
        return <StudentManagement />;
      case "Applied Applications":
        return <AppliedApplications />;
      case "Company Jobs":
        return <CompanyJobs />;
      case "Announcements":
        return <Announcements />;
      case "Summary Reports":
        return <SummaryReports />;
      case "Placement Analytics":
        return <PlacementAnalytics />;
      default:
        return <StudentManagement />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white/70 backdrop-blur-lg border-r border-gray-200 hidden md:flex flex-col p-4 shadow-lg">
        <div className="text-2xl font-bold text-indigo-600 mb-6">
          TPO Dashboard
        </div>

        {/* Sidebar Navigation */}
        <nav className="space-y-2">
          {MENU.map((m) => (
            <button
              key={m.key}
              onClick={() => setTab(m.key)}
              className={`flex items-center gap-3 px-4 py-2 w-full text-left rounded-xl transition-all ${
                tab === m.key
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-indigo-50"
              }`}
            >
              <span className="text-xl">{m.icon}</span>
              {m.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <span className="px-4 py-1 bg-indigo-100 text-indigo-700 font-medium rounded-full">
            🧭 Training & Placement Officer Panel
          </span>
        </div>

        {/* Dynamic content area */}
        <div className="bg-white p-6 rounded-2xl shadow-lg transition-all duration-300">
          {renderTab()}
        </div>
      </main>
    </div>
  );
}
