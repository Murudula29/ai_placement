







// // src/App.jsx
// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
// import Navbar from "./pages/general/Navbar";
// import ChatWidget from "./pages/general/ChatWidget";
// import Home from "./pages/general/Home";
// import About from "./pages/general/About";
// import Contact from "./pages/general/Contact";
// import Settings from "./pages/general/Settings";
// import Support from "./pages/general/Support";

// import Login from "./pages/auth/Login";
// import Signup from "./pages/auth/Signup";
// import AddPassword from "./pages/auth/AddPassword";

// import StudentDashboard from "./pages/dashboards/StudentDashboard";
// import TPODashboard from "./pages/dashboards/TPODashboard";
// import StudentManagement from "./pages/dashboards/tpo/StudentManagement";
// import Announcements from "./pages/dashboards/tpo/Announcements";
// import CompanyJobs from "./pages/dashboards/tpo/CompanyJobs";
// import SummaryReports from "./pages/dashboards/tpo/SummaryReports";
// import PlacementAnalytics from "./pages/dashboards/tpo/PlacementAnalytics";



// // ✅ Dashboard feature pages moved here
// import ResumeUploader from "./components/dashboard/ResumeUploader";
// import Recommendations from "./components/dashboard/roadmap/Recommendations";
// import Roadmap from "./components/dashboard/roadmap/Roadmap";
// import MockInterviews from "./components/dashboard/tracker/MockInterviews";
// import JobStatus from "./components/dashboard/tracker/JobStatus";
// import Events from "./components/dashboard/overview/Events";

// import Achievements from "./components/dashboard/overview/Achievements";
// import CompanyInsights from "./components/dashboard/tracker/CompanyInsights";
// import Quizzes from "./components/dashboard/roadmap/Quizzes";

// import { AuthProvider, useAuth } from "./auth/AuthContext";

// import "./styles.css";

// /** Protected route guard */
// function ProtectedRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   if (loading) {
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );
//   }
//   if (!currentUser) return <Navigate to="/login" replace />;
//   return children;
// }

// /** Public-only guard */
// function PublicOnlyRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   if (loading) {
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );
//   }
//   if (currentUser) return <Navigate to="/" replace />;
//   return children;
// }

// /** Banner for Google-only users to add a password */
// function GoogleOnlyNudge() {
//   const { currentUser } = useAuth();
//   if (!currentUser) return null;

//   const hasPassword = currentUser.providerData?.some(
//     (p) => p.providerId === "password"
//   );
//   const hasGoogle = currentUser.providerData?.some(
//     (p) => p.providerId === "google.com"
//   );

//   if (hasGoogle && !hasPassword) {
//     return (
//       <div className="container">
//         <div className="alert alert-warning d-flex justify-content-between align-items-center py-2 px-3 mb-3">
//           <span>
//             You signed in with Google platform. Add a password so email+password login
//             also works.
//           </span>
//           <Link className="btn btn-sm btn-outline-dark" to="/add-password">
//             Add Password
//           </Link>
//         </div>
//       </div>
//     );
//   }
//   return null;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <GoogleOnlyNudge />

//         <main className="container py-4">
//           <Routes>
//             {/* Public pages */}
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* Auth pages */}
//             <Route
//               path="/login"
//               element={
//                 <PublicOnlyRoute>
//                   <Login />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/signup"
//               element={
//                 <PublicOnlyRoute>
//                   <Signup />
//                 </PublicOnlyRoute>
//               }
//             />

//             {/* Add password */}
//             <Route
//               path="/add-password"
//               element={
//                 <ProtectedRoute>
//                   <AddPassword />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Protected pages */}
            
//             <Route
//               path="/settings"
//               element={
//                 <ProtectedRoute>
//                   <Settings />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/support"
//               element={
//                 <ProtectedRoute>
//                   <Support />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Dashboards */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />
            
//             <Route
//               path="/tpo"
//               element={
//                 <ProtectedRoute>
//                   <TPODashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* New Feature Pages */}
//             <Route
//               path="/resume-uploader"
//               element={
//                 <ProtectedRoute>
//                   <ResumeUploader />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/recommendations"
//               element={
//                 <ProtectedRoute>
//                   <Recommendations />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/roadmap"
//               element={
//                 <ProtectedRoute>
//                   <Roadmap />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/mock-interviews"
//               element={
//                 <ProtectedRoute>
//                   <MockInterviews />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/job-status"
//               element={
//                 <ProtectedRoute>
//                   <JobStatus />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/events"
//               element={
//                 <ProtectedRoute>
//                   <Events />
//                 </ProtectedRoute>
//               }
//             />
            
//             <Route
//               path="/achievements"
//               element={
//                 <ProtectedRoute>
//                   <Achievements />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/company-insights"
//               element={
//                 <ProtectedRoute>
//                   <CompanyInsights />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/quizzes"
//               element={
//                 <ProtectedRoute>
//                   <Quizzes />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Catch-all */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>

//         {/* Floating Chat Widget */}
//         <ChatWidget />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }





// // src/App.jsx
// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";

// // ✅ General Pages
// import Navbar from "./pages/general/Navbar";
// import ChatWidget from "./pages/general/ChatWidget";
// import Home from "./pages/general/Home";
// import About from "./pages/general/About";
// import Contact from "./pages/general/Contact";
// import Settings from "./pages/general/Settings";
// import Support from "./pages/general/Support";

// // ✅ Auth Pages
// import Login from "./pages/auth/Login";
// import Signup from "./pages/auth/Signup";
// import AddPassword from "./pages/auth/AddPassword";

// // ✅ Dashboards
// import StudentDashboard from "./pages/dashboards/StudentDashboard";
// import TPODashboard from "./pages/dashboards/TPODashboard";

// // ✅ TPO Dashboard Components
// import StudentManagement from "./components/tpo/StudentManagement.jsx";
// import Announcements from "./components/tpo/Announcements.jsx";
// import CompanyJobs from "./components/tpo/CompanyJobs.jsx";
// import SummaryReports from "./components/tpo/SummaryReports.jsx";
// import PlacementAnalytics from "./components/tpo/PlacementAnalytics.jsx";

// // ✅ Student Dashboard Components
// import ResumeUploader from "./components/dashboard/ResumeUploader";
// import Recommendations from "./components/dashboard/roadmap/Recommendations";
// import Roadmap from "./components/dashboard/roadmap/Roadmap";
// import MockInterviews from "./components/dashboard/tracker/MockInterviews";
// import JobStatus from "./components/dashboard/tracker/JobStatus";
// import Events from "./components/dashboard/overview/Events";
// import Achievements from "./components/dashboard/overview/Achievements";
// import CompanyInsights from "./components/dashboard/tracker/CompanyInsights";
// import Quizzes from "./components/dashboard/roadmap/Quizzes";

// // ✅ Auth Context
// import { AuthProvider, useAuth } from "./auth/AuthContext";

// import "./styles.css";

// /* -----------------------------
//    ✅ ROUTE GUARDS
// -------------------------------- */
// function ProtectedRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );
//   if (!currentUser) return <Navigate to="/login" replace />;
//   return children;
// }

// function PublicOnlyRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );
//   if (currentUser) return <Navigate to="/" replace />;
//   return children;
// }

// /* -----------------------------
//    ✅ Google-only Password Nudge
// -------------------------------- */
// function GoogleOnlyNudge() {
//   const { currentUser } = useAuth();
//   if (!currentUser) return null;

//   const hasPassword = currentUser.providerData?.some(
//     (p) => p.providerId === "password"
//   );
//   const hasGoogle = currentUser.providerData?.some(
//     (p) => p.providerId === "google.com"
//   );

//   if (hasGoogle && !hasPassword) {
//     return (
//       <div className="container">
//         <div className="alert alert-warning d-flex justify-content-between align-items-center py-2 px-3 mb-3">
//           <span>
//             You signed in with Google. Add a password so email + password login also works.
//           </span>
//           <Link className="btn btn-sm btn-outline-dark" to="/add-password">
//             Add Password
//           </Link>
//         </div>
//       </div>
//     );
//   }
//   return null;
// }

// /* -----------------------------
//    ✅ MAIN APP COMPONENT
// -------------------------------- */
// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <GoogleOnlyNudge />

//         <main className="container py-4">
//           <Routes>
//             {/* 🌐 Public Pages */}
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* 🔐 Auth Pages */}
//             <Route
//               path="/login"
//               element={
//                 <PublicOnlyRoute>
//                   <Login />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/signup"
//               element={
//                 <PublicOnlyRoute>
//                   <Signup />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/add-password"
//               element={
//                 <ProtectedRoute>
//                   <AddPassword />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ⚙️ Common Protected Pages */}
//             <Route
//               path="/settings"
//               element={
//                 <ProtectedRoute>
//                   <Settings />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/support"
//               element={
//                 <ProtectedRoute>
//                   <Support />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🎓 Student Dashboard */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🏫 TPO Dashboard */}
//             <Route
//               path="/tpo"
//               element={
//                 <ProtectedRoute>
//                   <TPODashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/student-management"
//               element={
//                 <ProtectedRoute>
//                   <StudentManagement />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/announcements"
//               element={
//                 <ProtectedRoute>
//                   <Announcements />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/company-jobs"
//               element={
//                 <ProtectedRoute>
//                   <CompanyJobs />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/summary-reports"
//               element={
//                 <ProtectedRoute>
//                   <SummaryReports />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/placement-analytics"
//               element={
//                 <ProtectedRoute>
//                   <PlacementAnalytics />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 📄 Student Dashboard Components */}
//             <Route
//               path="/resume-uploader"
//               element={
//                 <ProtectedRoute>
//                   <ResumeUploader />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/recommendations"
//               element={
//                 <ProtectedRoute>
//                   <Recommendations />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/roadmap"
//               element={
//                 <ProtectedRoute>
//                   <Roadmap />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/mock-interviews"
//               element={
//                 <ProtectedRoute>
//                   <MockInterviews />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/job-status"
//               element={
//                 <ProtectedRoute>
//                   <JobStatus />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/events"
//               element={
//                 <ProtectedRoute>
//                   <Events />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/achievements"
//               element={
//                 <ProtectedRoute>
//                   <Achievements />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/company-insights"
//               element={
//                 <ProtectedRoute>
//                   <CompanyInsights />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/quizzes"
//               element={
//                 <ProtectedRoute>
//                   <Quizzes />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🧭 Catch-all Redirect */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>

//         {/* 💬 Floating Chat Widget */}
//         <ChatWidget />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }





// // src/App.jsx
// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";

// // ✅ General Pages
// import Navbar from "./pages/general/Navbar";
// import ChatWidget from "./pages/general/ChatWidget";
// import Home from "./pages/general/Home";
// import About from "./pages/general/About";
// import Contact from "./pages/general/Contact";
// import Settings from "./pages/general/Settings";
// import Support from "./pages/general/Support";

// // ✅ Auth Pages
// import Login from "./pages/auth/Login";
// import Signup from "./pages/auth/Signup";
// import AddPassword from "./pages/auth/AddPassword";

// // ✅ Dashboards
// import StudentDashboard from "./pages/dashboards/StudentDashboard";
// import TPODashboard from "./pages/dashboards/TPODashboard";

// // ✅ TPO Dashboard Components
// import StudentManagement from "./components/tpo/StudentManagement.jsx";
// import Announcements from "./components/tpo/Announcements.jsx";
// import CompanyJobs from "./components/tpo/CompanyJobs.jsx";
// import SummaryReports from "./components/tpo/SummaryReports.jsx";
// import PlacementAnalytics from "./components/tpo/PlacementAnalytics.jsx";

// // ✅ Student Dashboard Components
// import ResumeUploader from "./components/dashboard/ResumeUploader";
// import Recommendations from "./components/dashboard/roadmap/Recommendations";
// import Roadmap from "./components/dashboard/roadmap/Roadmap";
// import MockInterviews from "./components/dashboard/tracker/MockInterviews";
// import JobStatus from "./components/dashboard/tracker/JobStatus";
// import Events from "./components/dashboard/overview/Events";
// import Achievements from "./components/dashboard/overview/Achievements";
// import CompanyInsights from "./components/dashboard/tracker/CompanyInsights";
// import Quizzes from "./components/dashboard/roadmap/Quizzes";

// // ✅ Auth Context
// import { AuthProvider, useAuth } from "./auth/AuthContext";

// import "./styles.css";

// /* -----------------------------
//    ✅ ROUTE GUARDS
// -------------------------------- */
// function ProtectedRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );
//   if (!currentUser) return <Navigate to="/login" replace />;
//   return children;
// }

// function PublicOnlyRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );
//   if (currentUser) return <Navigate to="/" replace />;
//   return children;
// }

// /* -----------------------------
//    ✅ Google-only Password Nudge
// -------------------------------- */
// function GoogleOnlyNudge() {
//   const { currentUser } = useAuth();
//   if (!currentUser) return null;

//   const hasPassword = currentUser.providerData?.some(
//     (p) => p.providerId === "password"
//   );
//   const hasGoogle = currentUser.providerData?.some(
//     (p) => p.providerId === "google.com"
//   );

//   if (hasGoogle && !hasPassword) {
//     return (
//       <div className="container">
//         <div className="alert alert-warning d-flex justify-content-between align-items-center py-2 px-3 mb-3">
//           <span>
//             You signed in with Google. Add a password so email + password login also works.
//           </span>
//           <Link className="btn btn-sm btn-outline-dark" to="/add-password">
//             Add Password
//           </Link>
//         </div>
//       </div>
//     );
//   }
//   return null;
// }

// /* -----------------------------
//    ✅ MAIN APP COMPONENT
// -------------------------------- */
// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <GoogleOnlyNudge />

//         <main className="container py-4">
//           <Routes>
//             {/* 🌐 Public Pages */}
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* 🔐 Auth Pages */}
//             <Route
//               path="/login"
//               element={
//                 <PublicOnlyRoute>
//                   <Login />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/signup"
//               element={
//                 <PublicOnlyRoute>
//                   <Signup />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/add-password"
//               element={
//                 <ProtectedRoute>
//                   <AddPassword />
//                 </ProtectedRoute>
//               }
//             />

//             {/* ⚙️ Common Protected Pages */}
//             <Route
//               path="/settings"
//               element={
//                 <ProtectedRoute>
//                   <Settings />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/support"
//               element={
//                 <ProtectedRoute>
//                   <Support />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🎓 Student Dashboard */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🏫 TPO Dashboard */}
//             <Route
//               path="/tpo"
//               element={
//                 <ProtectedRoute>
//                   <TPODashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/student-management"
//               element={
//                 <ProtectedRoute>
//                   <StudentManagement />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/announcements"
//               element={
//                 <ProtectedRoute>
//                   <Announcements />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/company-jobs"
//               element={
//                 <ProtectedRoute>
//                   <CompanyJobs />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/summary-reports"
//               element={
//                 <ProtectedRoute>
//                   <SummaryReports />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/placement-analytics"
//               element={
//                 <ProtectedRoute>
//                   <PlacementAnalytics />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 📄 Student Dashboard Components */}
//             <Route
//               path="/resume-uploader"
//               element={
//                 <ProtectedRoute>
//                   <ResumeUploader />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/recommendations"
//               element={
//                 <ProtectedRoute>
//                   <Recommendations />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/roadmap"
//               element={
//                 <ProtectedRoute>
//                   <Roadmap />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🎤 Fixed Mock Interviews Route */}
//             <Route
//               path="/mock-interviews"
//               element={
//                 <ProtectedRoute>
//                   <MockInterviews key={localStorage.getItem("studentId")} />
//                 </ProtectedRoute>
//               }
//             />

//             <Route
//               path="/job-status"
//               element={
//                 <ProtectedRoute>
//                   <JobStatus />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/events"
//               element={
//                 <ProtectedRoute>
//                   <Events />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/achievements"
//               element={
//                 <ProtectedRoute>
//                   <Achievements />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/company-insights"
//               element={
//                 <ProtectedRoute>
//                   <CompanyInsights />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/quizzes"
//               element={
//                 <ProtectedRoute>
//                   <Quizzes />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🧭 Catch-all Redirect */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>

//         {/* 💬 Floating Chat Widget */}
//         <ChatWidget />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }





// // src/App.jsx
// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from "react-router-dom";
// import Navbar from "./pages/general/Navbar";
// import ChatWidget from "./pages/general/ChatWidget";
// import Home from "./pages/general/Home";
// import About from "./pages/general/About";
// import Contact from "./pages/general/Contact";
// import Settings from "./pages/general/Settings";
// import Support from "./pages/general/Support";
// import Login from "./pages/auth/Login";
// import Signup from "./pages/auth/Signup";
// import AddPassword from "./pages/auth/AddPassword";
// import StudentDashboard from "./pages/dashboards/StudentDashboard";
// import TPODashboard from "./pages/dashboards/TPODashboard";
// import StudentManagement from "./components/tpo/StudentManagement";
// import Announcements from "./components/tpo/Announcements";
// import CompanyJobs from "./components/tpo/CompanyJobs";
// import SummaryReports from "./components/tpo/SummaryReports";
// import PlacementAnalytics from "./components/tpo/PlacementAnalytics";
// import AppliedApplications from "./components/tpo/AppliedApplications";
// import ResumeUploader from "./components/dashboard/ResumeUploader";
// import Recommendations from "./components/dashboard/roadmap/Recommendations";
// import Roadmap from "./components/dashboard/roadmap/Roadmap";
// import MockInterviews from "./components/dashboard/tracker/MockInterviews";
// import AppliedJobStatus from "./components/dashboard/tracker/AppliedJobStatus";
// import JobListings from "./components/dashboard/tracker/JobListings";
// import Events from "./components/dashboard/overview/Events";
// import Achievements from "./components/dashboard/overview/Achievements";
// import Quizzes from "./components/dashboard/roadmap/Quizzes";
// import { AuthProvider, useAuth } from "./auth/AuthContext";
// import "./styles.css";

// /* -----------------------------
//    ✅ ROUTE GUARDS
// -------------------------------- */
// function ProtectedRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   const location = useLocation(); // 🆕 Capture current path

//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );

//   if (!currentUser)
//     return (
//       <Navigate
//         to={`/login?redirect=${encodeURIComponent(location.pathname)}`} // 🆕 redirect back after login
//         replace
//       />
//     );

//   return children;
// }

// function PublicOnlyRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   const query = new URLSearchParams(window.location.search);
//   const redirectPath = query.get("redirect");

//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );

//   if (currentUser)
//     return <Navigate to={redirectPath || "/"} replace />; // 🆕 Return user to intended route

//   return children;
// }

// /* -----------------------------
//    ✅ MAIN APP COMPONENT
// -------------------------------- */
// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <main className="container py-4">
//           <Routes>
//             {/* 🌐 Public Pages */}
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* 🔐 Auth Pages */}
//             <Route
//               path="/login"
//               element={
//                 <PublicOnlyRoute>
//                   <Login />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/signup"
//               element={
//                 <PublicOnlyRoute>
//                   <Signup />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/add-password"
//               element={
//                 <ProtectedRoute>
//                   <AddPassword />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🎓 Student Dashboard */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/applied-status"
//               element={
//                 <ProtectedRoute>
//                   <AppliedJobStatus />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/job/:id"
//               element={
//                 <ProtectedRoute>
//                   <JobListings />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🏫 TPO Dashboard */}
//             <Route
//               path="/tpo"
//               element={
//                 <ProtectedRoute>
//                   <TPODashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/applied-applications"
//               element={
//                 <ProtectedRoute>
//                   <AppliedApplications />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🧭 Catch-all */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>
//         <ChatWidget />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }





// // src/App.jsx
// import React from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
//   useLocation,
// } from "react-router-dom";
// import Navbar from "./pages/general/Navbar";
// import ChatWidget from "./pages/general/ChatWidget";
// import Home from "./pages/general/Home";
// import About from "./pages/general/About";
// import Contact from "./pages/general/Contact";
// import Settings from "./pages/general/Settings";
// import Support from "./pages/general/Support";
// import Login from "./pages/auth/Login";
// import Signup from "./pages/auth/Signup";
// import AddPassword from "./pages/auth/AddPassword";
// import StudentDashboard from "./pages/dashboards/StudentDashboard";
// import TPODashboard from "./pages/dashboards/TPODashboard";
// import StudentManagement from "./components/tpo/StudentManagement";
// import Announcements from "./components/tpo/Announcements";
// import CompanyJobs from "./components/tpo/CompanyJobs";
// import SummaryReports from "./components/tpo/SummaryReports";
// import PlacementAnalytics from "./components/tpo/PlacementAnalytics";
// import AppliedApplications from "./components/tpo/AppliedApplications";
// import ResumeUploader from "./components/dashboard/ResumeUploader";
// import Recommendations from "./components/dashboard/roadmap/Recommendations";
// import Roadmap from "./components/dashboard/roadmap/Roadmap";
// import MockInterviews from "./components/dashboard/tracker/MockInterviews";
// import AppliedJobStatus from "./components/dashboard/tracker/AppliedJobStatus";
// import JobListings from "./components/dashboard/tracker/JobListings";
// import Events from "./components/dashboard/overview/Events";
// import Achievements from "./components/dashboard/overview/Achievements";
// import Quizzes from "./components/dashboard/roadmap/Quizzes";
// import { AuthProvider, useAuth } from "./auth/AuthContext";
// import "./styles.css";

// /* -----------------------------
//    ✅ Role-Based Route Guards
// -------------------------------- */
// function ProtectedRoute({ children, allowedRoles }) {
//   const { currentUser, loading } = useAuth();
//   const location = useLocation();
//   const userRole = localStorage.getItem("userRole"); // stored after login

//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );

//   if (!currentUser)
//     return (
//       <Navigate
//         to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
//         replace
//       />
//     );

//   // ❌ If user tries to access a route not allowed for their role
//   if (allowedRoles && !allowedRoles.includes(userRole)) {
//     alert(
//       `Access denied. You are logged in as a ${userRole.toUpperCase()}. Please use the correct role.`
//     );
//     return <Navigate to="/" replace />;
//   }

//   return children;
// }

// function PublicOnlyRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   const userRole = localStorage.getItem("userRole");
//   const query = new URLSearchParams(window.location.search);
//   const redirectPath = query.get("redirect");

//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );

//   // If logged in, redirect to role-based dashboard
//   if (currentUser) {
//     if (userRole === "tpo") return <Navigate to="/tpo" replace />;
//     if (userRole === "student") return <Navigate to="/student" replace />;
//     return <Navigate to="/" replace />;
//   }

//   return children;
// }

// /* -----------------------------
//    ✅ MAIN APP COMPONENT
// -------------------------------- */
// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <main className="container py-4">
//           <Routes>
//             {/* 🌐 Public Pages */}
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* 🔐 Auth Pages */}
//             <Route
//               path="/login"
//               element={
//                 <PublicOnlyRoute>
//                   <Login />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/signup"
//               element={
//                 <PublicOnlyRoute>
//                   <Signup />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/add-password"
//               element={
//                 <ProtectedRoute allowedRoles={["student", "tpo"]}>
//                   <AddPassword />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🎓 Student Dashboard (Restricted) */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/applied-status"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <AppliedJobStatus />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/job/:id"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <JobListings />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🏫 TPO Dashboard (Restricted) */}
//             <Route
//               path="/tpo"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <TPODashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/applied-applications"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <AppliedApplications />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/student-management"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <StudentManagement />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🧭 Catch-all */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>
//         <ChatWidget />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }








// // src/App.jsx
// import React, { useEffect } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
//   useNavigate,
//   useLocation,
// } from "react-router-dom";
// import Navbar from "./pages/general/Navbar";
// import ChatWidget from "./pages/general/ChatWidget";
// import Home from "./pages/general/Home";
// import About from "./pages/general/About";
// import Contact from "./pages/general/Contact";
// import Login from "./pages/auth/Login";
// import Signup from "./pages/auth/Signup";
// import AddPassword from "./pages/auth/AddPassword";
// import StudentDashboard from "./pages/dashboards/StudentDashboard";
// import TPODashboard from "./pages/dashboards/TPODashboard";
// import AppliedApplications from "./components/tpo/AppliedApplications";
// import AppliedJobStatus from "./components/dashboard/tracker/AppliedJobStatus";
// import JobListings from "./components/dashboard/tracker/JobListings";
// import { AuthProvider, useAuth } from "./auth/AuthContext";
// import "./styles.css";

// /* ✅ Role-based Route Guard */
// function ProtectedRoute({ children, allowedRoles }) {
//   const { currentUser, loading } = useAuth();
//   const location = useLocation();
//   const userRole = localStorage.getItem("userRole");

//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );

//   if (!currentUser)
//     return (
//       <Navigate
//         to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
//         replace
//       />
//     );

//   // ❌ Block incorrect role access
//   if (allowedRoles && !allowedRoles.includes(userRole)) {
//     alert(`Access denied! You are logged in as a ${userRole.toUpperCase()}.`);
//     return <Navigate to={`/${userRole}`} replace />;
//   }

//   return children;
// }

// /* ✅ Public route redirect based on role */
// function PublicOnlyRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   const userRole = localStorage.getItem("userRole");

//   if (loading)
//     return (
//       <div className="container py-5 text-center text-muted">
//         Checking sign-in…
//       </div>
//     );

//   if (currentUser) {
//     if (userRole === "tpo") return <Navigate to="/tpo" replace />;
//     if (userRole === "student") return <Navigate to="/student" replace />;
//   }

//   return children;
// }

// /* ✅ AutoRedirect component (for refresh handling) */
// function AutoRedirect() {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const role = localStorage.getItem("userRole");
//     if (role === "tpo") navigate("/tpo");
//     else if (role === "student") navigate("/student");
//   }, [navigate]);

//   return <Home />;
// }

// /* ✅ MAIN APP */
// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <main className="container py-4">
//           <Routes>
//             {/* 🌐 Public Routes */}
//             <Route path="/" element={<AutoRedirect />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* 🔐 Auth Routes */}
//             <Route
//               path="/login"
//               element={
//                 <PublicOnlyRoute>
//                   <Login />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/signup"
//               element={
//                 <PublicOnlyRoute>
//                   <Signup />
//                 </PublicOnlyRoute>
//               }
//             />

//             {/* 🎓 Student Routes */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/applied-status"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <AppliedJobStatus />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/job/:id"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <JobListings />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🏫 TPO Routes */}
//             <Route
//               path="/tpo"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <TPODashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/applied-applications"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <AppliedApplications />
//                 </ProtectedRoute>
//               }
//             />

//             {/* 🔁 Fallback */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>
//         <ChatWidget />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }







// // src/App.jsx
// import React, { useEffect } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
//   useNavigate,
//   useLocation,
// } from "react-router-dom";

// import Navbar from "./pages/general/Navbar";
// import ChatWidget from "./pages/general/ChatWidget";

// // General Pages
// import Home from "./pages/general/Home";
// import About from "./pages/general/About";
// import Contact from "./pages/general/Contact";
// import Profile from "./pages/general/Profile";
// import Settings from "./pages/general/Settings";
// import Support from "./pages/general/Support";

// // Auth
// import Login from "./pages/auth/Login";
// import Signup from "./pages/auth/Signup";
// import AddPassword from "./pages/auth/AddPassword";

// // Dashboards
// import StudentDashboard from "./pages/dashboards/StudentDashboard";
// import TPODashboard from "./pages/dashboards/TPODashboard";

// // Components
// import AppliedApplications from "./components/tpo/AppliedApplications";
// import AppliedJobStatus from "./components/dashboard/tracker/AppliedJobStatus";
// import JobListings from "./components/dashboard/tracker/JobListings";

// import { AuthProvider, useAuth } from "./auth/AuthContext";

// import "./styles.css";

// /* =======================
//       ROLE PROTECTION
// ======================= */
// function ProtectedRoute({ children, allowedRoles }) {
//   const { currentUser, loading } = useAuth();
//   const location = useLocation();
//   const userRole = localStorage.getItem("userRole");

//   if (loading)
//     return <div className="container py-5 text-center muted">Checking sign-in…</div>;

//   if (!currentUser)
//     return (
//       <Navigate
//         to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
//         replace
//       />
//     );

//   if (allowedRoles && !allowedRoles.includes(userRole)) {
//     alert(`Access denied for role: ${userRole}`);
//     return <Navigate to={`/${userRole}`} replace />;
//   }

//   return children;
// }

// /* =======================
//      PUBLIC ONLY ROUTES
// ======================= */
// function PublicOnlyRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   const userRole = localStorage.getItem("userRole");

//   if (loading)
//     return <div className="container py-5 text-center">Checking…</div>;

//   if (currentUser) {
//     if (userRole === "tpo") return <Navigate to="/tpo" replace />;
//     if (userRole === "student") return <Navigate to="/student" replace />;
//   }

//   return children;
// }

// /* =======================
//      AUTOROUTE (UPDATED)
// ======================= */
// function AutoRedirect() {
//   const navigate = useNavigate();
//   const { currentUser } = useAuth();

//   useEffect(() => {
//     const role = localStorage.getItem("userRole");
//     const comingFromLogin = sessionStorage.getItem("fromLogin");

//     // Redirect ONLY immediately after login/signup
//     if (comingFromLogin && currentUser) {
//       if (role === "tpo") navigate("/tpo");
//       else if (role === "student") navigate("/student");

//       // Clear the flag so Home is accessible afterwards
//       sessionStorage.removeItem("fromLogin");
//     }
//   }, [navigate, currentUser]);

//   return <Home />;
// }

// /* =======================
//             APP
// ======================= */
// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />

//         <main className="container py-4">
//           <Routes>
//             {/* Public */}
//             <Route path="/" element={<AutoRedirect />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* 👤 PROFILE pages */}
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/settings" element={<Settings />} />
//             <Route path="/support" element={<Support />} />

//             {/* Auth */}
//             <Route
//               path="/login"
//               element={
//                 <PublicOnlyRoute>
//                   <Login />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/signup"
//               element={
//                 <PublicOnlyRoute>
//                   <Signup />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route path="/add-password" element={<AddPassword />} />

//             {/* Student */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/applied-status"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <AppliedJobStatus />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/job/:id"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <JobListings />
//                 </ProtectedRoute>
//               }
//             />

//             {/* TPO */}
//             <Route
//               path="/tpo"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <TPODashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/applied-applications"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <AppliedApplications />
//                 </ProtectedRoute>
//               }
//             />

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>

//         <ChatWidget />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }





// import React, { useEffect } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
//   useNavigate,
//   useLocation,
// } from "react-router-dom";

// import Navbar from "./pages/general/Navbar";
// import ChatWidget from "./pages/general/ChatWidget";

// // General Pages
// import Home from "./pages/general/Home";
// import About from "./pages/general/About";
// import Contact from "./pages/general/Contact";
// import Profile from "./pages/general/Profile";
// import Settings from "./pages/general/Settings";
// import Support from "./pages/general/Support";

// // Auth
// import Login from "./pages/auth/Login";
// import Signup from "./pages/auth/Signup";
// import AddPassword from "./pages/auth/AddPassword";

// // Dashboards
// import StudentDashboard from "./pages/dashboards/StudentDashboard";
// import TPODashboard from "./pages/dashboards/TPODashboard";

// // Components
// import AppliedApplications from "./components/tpo/AppliedApplications";
// import AppliedJobStatus from "./components/dashboard/tracker/AppliedJobStatus";
// import JobListings from "./components/dashboard/tracker/JobListings";

// // ✅ (Optional) Add this when you build your support ticket page
// // import TPOSupportTickets from "./pages/tpo/TPOSupportTickets";

// import { AuthProvider, useAuth } from "./auth/AuthContext";
// import "./styles.css";

// /* =======================
//    ROLE PROTECTION
// ======================= */
// function ProtectedRoute({ children, allowedRoles }) {
//   const { currentUser, loading } = useAuth();
//   const location = useLocation();
//   const userRole = localStorage.getItem("userRole");

//   if (loading)
//     return (
//       <div className="container py-5 text-center muted">Checking sign-in…</div>
//     );

//   if (!currentUser)
//     return (
//       <Navigate
//         to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
//         replace
//       />
//     );

//   if (allowedRoles && !allowedRoles.includes(userRole)) {
//     alert(`Access denied for role: ${userRole}`);
//     return <Navigate to={`/${userRole}`} replace />;
//   }

//   return children;
// }

// /* =======================
//    PUBLIC ONLY ROUTES
// ======================= */
// function PublicOnlyRoute({ children }) {
//   const { currentUser, loading } = useAuth();
//   const userRole = localStorage.getItem("userRole");

//   if (loading)
//     return <div className="container py-5 text-center">Checking…</div>;

//   if (currentUser) {
//     if (userRole === "tpo") return <Navigate to="/tpo" replace />;
//     if (userRole === "student") return <Navigate to="/student" replace />;
//   }

//   return children;
// }

// /* =======================
//    AUTOROUTE
// ======================= */
// function AutoRedirect() {
//   const navigate = useNavigate();
//   const { currentUser } = useAuth();

//   useEffect(() => {
//     const role = localStorage.getItem("userRole");
//     const comingFromLogin = sessionStorage.getItem("fromLogin");

//     // Redirect ONLY after login/signup
//     if (comingFromLogin && currentUser) {
//       if (role === "tpo") navigate("/tpo");
//       else if (role === "student") navigate("/student");
//       sessionStorage.removeItem("fromLogin");
//     }
//   }, [navigate, currentUser]);

//   return <Home />;
// }

// /* =======================
//             APP
// ======================= */
// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Navbar />
//         <main className="container py-4">
//           <Routes>
//             {/* Public */}
//             <Route path="/" element={<AutoRedirect />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />

//             {/* Profile / Settings */}
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/settings" element={<Settings />} />
//             <Route path="/support" element={<Support />} />

//             {/* Auth */}
//             <Route
//               path="/login"
//               element={
//                 <PublicOnlyRoute>
//                   <Login />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route
//               path="/signup"
//               element={
//                 <PublicOnlyRoute>
//                   <Signup />
//                 </PublicOnlyRoute>
//               }
//             />
//             <Route path="/add-password" element={<AddPassword />} />

//             {/* Student */}
//             <Route
//               path="/student"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <StudentDashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/applied-status"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <AppliedJobStatus />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/student/job/:id"
//               element={
//                 <ProtectedRoute allowedRoles={["student"]}>
//                   <JobListings />
//                 </ProtectedRoute>
//               }
//             />

//             {/* TPO */}
//             <Route
//               path="/tpo"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <TPODashboard />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/tpo/applied-applications"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <AppliedApplications />
//                 </ProtectedRoute>
//               }
//             />
//             {/* (Optional Future Route)
//             <Route
//               path="/tpo/support-tickets"
//               element={
//                 <ProtectedRoute allowedRoles={["tpo"]}>
//                   <TPOSupportTickets />
//                 </ProtectedRoute>
//               }
//             /> */}

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </main>
//         <ChatWidget />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }






import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

// 🧭 Components
import Navbar from "./pages/general/Navbar";
import ChatWidget from "./pages/general/ChatWidget";

// 🌍 General Pages
import Home from "./pages/general/Home";
import About from "./pages/general/About";
import Contact from "./pages/general/Contact";
import Profile from "./pages/general/Profile";
import Settings from "./pages/general/Settings";
import Support from "./pages/general/Support";

// 🔐 Auth Pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import AddPassword from "./pages/auth/AddPassword";

// 🧑‍🎓 Dashboards
import StudentDashboard from "./pages/dashboards/StudentDashboard";
import TPODashboard from "./pages/dashboards/TPODashboard";

// 📦 Components
import AppliedApplications from "./components/tpo/AppliedApplications";
import AppliedJobStatus from "./components/dashboard/tracker/AppliedJobStatus";
import JobListings from "./components/dashboard/tracker/JobListings";

// 🧰 TPO Pages
import TPOSupportTickets from "./pages/tpo/TPOSupportTickets";

import { AuthProvider, useAuth } from "./auth/AuthContext";
import "./styles.css";

/* =======================
   ROLE PROTECTION
======================= */
function ProtectedRoute({ children, allowedRoles }) {
  const { currentUser, loading } = useAuth();
  const location = useLocation();
  const userRole = localStorage.getItem("userRole");

  if (loading)
    return (
      <div className="container py-5 text-center text-muted">
        Checking sign-in…
      </div>
    );

  if (!currentUser)
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
        replace
      />
    );

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    alert(`Access denied for role: ${userRole}`);
    return <Navigate to={`/${userRole}`} replace />;
  }

  return children;
}

/* =======================
   PUBLIC-ONLY ROUTE
======================= */
function PublicOnlyRoute({ children }) {
  const { currentUser, loading } = useAuth();
  const userRole = localStorage.getItem("userRole");

  if (loading)
    return <div className="container py-5 text-center">Checking…</div>;

  if (currentUser) {
    if (userRole === "tpo") return <Navigate to="/tpo" replace />;
    if (userRole === "student") return <Navigate to="/student" replace />;
  }

  return children;
}

/* =======================
   AUTO ROUTE REDIRECT
======================= */
function AutoRedirect() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    const comingFromLogin = sessionStorage.getItem("fromLogin");

    // Redirect ONLY after login/signup
    if (comingFromLogin && currentUser) {
      if (role === "tpo") navigate("/tpo");
      else if (role === "student") navigate("/student");
      sessionStorage.removeItem("fromLogin");
    }
  }, [navigate, currentUser]);

  return <Home />;
}

/* =======================
            APP
======================= */
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* 🔝 Navbar visible on all pages */}
        <Navbar />

        {/* 🌍 Main routes */}
        <main className="container py-4">
          <Routes>
            {/* Public */}
            <Route path="/" element={<AutoRedirect />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Profile / Settings */}
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/support" element={<Support />} />

            {/* Auth */}
            <Route
              path="/login"
              element={
                <PublicOnlyRoute>
                  <Login />
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/signup"
              element={
                <PublicOnlyRoute>
                  <Signup />
                </PublicOnlyRoute>
              }
            />
            <Route path="/add-password" element={<AddPassword />} />

            {/* 🎓 Student Dashboard */}
            <Route
              path="/student"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/applied-status"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <AppliedJobStatus />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/job/:id"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <JobListings />
                </ProtectedRoute>
              }
            />

            {/* 🧑‍💼 TPO Dashboard */}
            <Route
              path="/tpo"
              element={
                <ProtectedRoute allowedRoles={["tpo"]}>
                  <TPODashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tpo/applied-applications"
              element={
                <ProtectedRoute allowedRoles={["tpo"]}>
                  <AppliedApplications />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tpo/support-tickets"
              element={
                <ProtectedRoute allowedRoles={["tpo"]}>
                  <TPOSupportTickets />
                </ProtectedRoute>
              }
            />

            {/* 404 fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* 💬 AI Chat Assistant */}
        <ChatWidget userEmail={localStorage.getItem("userEmail")} />
      </BrowserRouter>
    </AuthProvider>
  );
}
