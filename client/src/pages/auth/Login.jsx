


// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import "../../styles/Login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { loginEmail, loginWithGoogle } = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       await loginEmail(email, password);
//       navigate("/");
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handleGoogle = async () => {
//     setError("");
//     try {
//       await loginWithGoogle();
//       navigate("/");
//     } catch (err) {
//       if (err.code === "auth/popup-closed-by-user") {
//         setError("Google login popup was closed before completing.");
//       } else if (err.code === "auth/provider-already-linked") {
//         setError("This Google account is already linked with another login method.");
//       } else {
//         setError(err.message);
//       }
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         {error && <div className="error">{error}</div>}
//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Login</button>
//         <button type="button" className="google-btn" onClick={handleGoogle}>
//           Login with Google
//         </button>
//         <p>
//           Don't have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }





// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { loginEmail, loginWithGoogle, currentUser } = useAuth();

//   // ✅ Helper: Sync user with backend MongoDB
//   const syncStudentWithDB = async (email, name = "User") => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/students/sync", {
//         email,
//         name,
//       });

//       const student = res.data.student;

//       // ✅ Store essential info locally
//       localStorage.setItem("studentId", student._id);
//       localStorage.setItem("studentName", student.name);
//       localStorage.setItem("studentEmail", student.email);

//       console.log("✅ Student synced:", student);
//     } catch (err) {
//       console.error("❌ Failed to sync student with backend:", err.message);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       // ✅ Step 1: Firebase login
//       const userCredential = await loginEmail(email, password);
//       const user = userCredential.user;

//       // ✅ Step 2: Sync with backend MongoDB
//       await syncStudentWithDB(user.email, user.displayName || "Student");

//       // ✅ Step 3: Redirect
//       navigate("/");
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handleGoogle = async () => {
//     setError("");
//     try {
//       // ✅ Step 1: Firebase Google login
//       const userCredential = await loginWithGoogle();
//       const user = userCredential.user;

//       // ✅ Step 2: Sync with backend MongoDB
//       await syncStudentWithDB(user.email, user.displayName || "Google User");

//       // ✅ Step 3: Redirect
//       navigate("/");
//     } catch (err) {
//       if (err.code === "auth/popup-closed-by-user") {
//         setError("Google login popup was closed before completing.");
//       } else if (err.code === "auth/provider-already-linked") {
//         setError("This Google account is already linked with another login method.");
//       } else {
//         setError(err.message);
//       }
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>

//         <button type="button" className="google-btn" onClick={handleGoogle}>
//           Login with Google
//         </button>

//         <p>
//           Don't have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { loginEmail, loginWithGoogle } = useAuth();

//   // ✅ Helper: Sync user (student/TPO) with backend
//   const syncUserWithDB = async (email, name = "User") => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/users/sync", {
//         email,
//         name,
//       });

//       const user = res.data.user;

//       // ✅ Save minimal user data locally
//       localStorage.setItem("userId", user._id);
//       localStorage.setItem("userName", user.name);
//       localStorage.setItem("userEmail", user.email);
//       localStorage.setItem("userRole", user.role);

//       console.log("✅ User synced:", user);
//       return user;
//     } catch (err) {
//       console.error("❌ Failed to sync user:", err.message);
//       return null;
//     }
//   };

//   // ✅ Get role from backend and redirect accordingly
//   const handleRedirectByRole = async (email) => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/users/role/${email}`);
//       const { role } = res.data;

//       if (role === "tpo") navigate("/tpo");
//       else navigate("/student");
//     } catch (err) {
//       console.error("❌ Failed to fetch user role:", err.message);
//       navigate("/student"); // fallback
//     }
//   };

//   // ✅ Handle normal email/password login
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       // Step 1: Firebase login
//       const userCredential = await loginEmail(email, password);
//       const user = userCredential.user;

//       // Step 2: Sync user with backend MongoDB
//       const syncedUser = await syncUserWithDB(user.email, user.displayName || "Student");

//       // Step 3: Redirect based on role
//       if (syncedUser) {
//         if (syncedUser.role === "tpo") navigate("/tpo");
//         else navigate("/student");
//       } else {
//         await handleRedirectByRole(user.email);
//       }
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   // ✅ Handle Google login
//   const handleGoogle = async () => {
//     setError("");

//     try {
//       // Step 1: Firebase Google login
//       const userCredential = await loginWithGoogle();
//       const user = userCredential.user;

//       // Step 2: Sync user with backend MongoDB
//       const syncedUser = await syncUserWithDB(user.email, user.displayName || "Google User");

//       // Step 3: Redirect based on role
//       if (syncedUser) {
//         if (syncedUser.role === "tpo") navigate("/tpo");
//         else navigate("/student");
//       } else {
//         await handleRedirectByRole(user.email);
//       }
//     } catch (err) {
//       if (err.code === "auth/popup-closed-by-user") {
//         setError("Google login popup was closed before completing.");
//       } else if (err.code === "auth/provider-already-linked") {
//         setError("This Google account is already linked with another login method.");
//       } else {
//         setError(err.message);
//       }
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>

//         <button type="button" className="google-btn" onClick={handleGoogle}>
//           Login with Google
//         </button>

//         <p>
//           Don't have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }



// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { loginEmail, loginWithGoogle } = useAuth();

//   // ✅ Verify and redirect by role
//   const verifyAndRedirect = async (email, name) => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/users/sync", {
//         email,
//         name,
//         role,
//       });

//       const user = res.data.user;

//       if (user.role !== role) {
//         throw new Error(
//           `❌ You are registered as a ${user.role.toUpperCase()}. Please log in under the correct role.`
//         );
//       }

//       // ✅ Redirect based on role
//       if (user.role === "tpo") navigate("/tpo");
//       else navigate("/student");
//     } catch (err) {
//       const message =
//         err.response?.data?.error ||
//         err.message ||
//         "Login failed. Try again.";
//       setError(message);
//     }
//   };

//   // ✅ Handle normal email/password login
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const userCredential = await loginEmail(email, password);
//       const user = userCredential.user;
//       await verifyAndRedirect(user.email, user.displayName || "User");
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   // ✅ Handle Google login
//   const handleGoogle = async () => {
//     setError("");

//     try {
//       const userCredential = await loginWithGoogle();
//       const user = userCredential.user;
//       await verifyAndRedirect(user.email, user.displayName || "Google User");
//     } catch (err) {
//       const message =
//         err.response?.data?.error ||
//         err.message ||
//         "Google login failed. Try again.";
//       setError(message);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <select
//           value={role}
//           onChange={(e) => setRole(e.target.value)}
//           required
//           className="role-select"
//         >
//           <option value="student">🎓 Student</option>
//           <option value="tpo">🏢 TPO (Placement Officer)</option>
//         </select>

//         <button type="submit">Login</button>

//         <button
//           type="button"
//           className="google-btn"
//           onClick={handleGoogle}
//         >
//           Login with Google
//         </button>

//         <p>
//           Don’t have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }





// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { loginEmail } = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       // Step 1: Firebase login
//       const userCredential = await loginEmail(email, password);
//       const user = userCredential.user;

//       // Step 2: Verify role with backend
//       const verifyRes = await axios.post("http://localhost:5000/api/users/verify-role", {
//         email: user.email,
//         role,
//       });

//       if (verifyRes.status === 200) {
//         // Step 3: Redirect
//         if (role === "tpo") navigate("/tpo");
//         else navigate("/student");
//       }
//     } catch (err) {
//       setError(err.response?.data?.error || "Login failed. Please try again.");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         {/* 🎓 Role Selector */}
//         <select value={role} onChange={(e) => setRole(e.target.value)} required>
//           <option value="student">🎓 Student</option>
//           <option value="tpo">🏢 TPO (Placement Officer)</option>
//         </select>

//         <button type="submit">Login</button>

//         <p>
//           Don't have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }






// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { loginEmail } = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       // ✅ Step 1: Firebase login
//       const userCredential = await loginEmail(email, password);
//       const user = userCredential.user;

//       // ✅ Step 2: Verify role with backend
//       const verifyRes = await axios.post(
//         "http://localhost:5000/api/users/verify-role",
//         { email: user.email, role }
//       );

//       if (verifyRes.status === 200) {
//         const verifiedUser = verifyRes.data.user;

//         // ✅ Step 3: Store role and details locally
//         localStorage.setItem("userRole", verifiedUser.role);
//         localStorage.setItem("userEmail", verifiedUser.email);
//         localStorage.setItem("userName", verifiedUser.name);

//         // ✅ Step 4: Redirect by role
//         if (verifiedUser.role === "tpo") navigate("/tpo");
//         else navigate("/student");
//       }
//     } catch (err) {
//       setError(
//         err.response?.data?.error ||
//           "❌ Login failed. Check your credentials or selected role."
//       );
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         {/* 🎓 Role Selector */}
//         <select
//           value={role}
//           onChange={(e) => setRole(e.target.value)}
//           required
//         >
//           <option value="student">🎓 Student</option>
//           <option value="tpo">🏢 TPO (Placement Officer)</option>
//         </select>

//         <button type="submit">Login</button>

//         <p>
//           Don't have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const { loginEmail } = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");
//     setLoading(true);

//     try {
//       // ✅ Step 1: Verify user’s role first
//       const verifyRes = await axios.post("http://localhost:5000/api/users/verify-role", {
//         email,
//         role,
//       });

//       if (verifyRes.status === 200) {
//         // ✅ Step 2: Proceed with Firebase login
//         const userCredential = await loginEmail(email, password);
//         const user = userCredential.user;

//         // ✅ Step 3: Save info locally
//         localStorage.setItem("userEmail", user.email);
//         localStorage.setItem("userRole", role);

//         // ✅ Step 4: Redirect based on verified role
//         setSuccess("✅ Login successful! Redirecting...");
//         setTimeout(() => {
//           navigate(role === "tpo" ? "/tpo" : "/student");
//         }, 1000);
//       }
//     } catch (err) {
//       console.error("❌ Login Error:", err);
//       if (err.response?.data?.error) {
//         setError(err.response.data.error);
//       } else if (err.code === "auth/wrong-password") {
//         setError("Incorrect password. Please try again.");
//       } else if (err.code === "auth/user-not-found") {
//         setError("No account found with this email. Please sign up.");
//       } else {
//         setError("Something went wrong. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>

//         {/* 🚨 Popup Alert (Error) */}
//         {error && (
//           <div className="popup error-popup">
//             <span>⚠️ {error}</span>
//           </div>
//         )}

//         {/* ✅ Popup Alert (Success) */}
//         {success && (
//           <div className="popup success-popup">
//             <span>🎉 {success}</span>
//           </div>
//         )}

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         {/* 🎓 Role Selector */}
//         <select value={role} onChange={(e) => setRole(e.target.value)} required>
//           <option value="student">🎓 Student</option>
//           <option value="tpo">🏢 TPO (Placement Officer)</option>
//         </select>

//         <button type="submit" disabled={loading}>
//           {loading ? "⏳ Logging in..." : "Login"}
//         </button>

//         <p>
//           Don't have an account? <Link to="/signup">Sign Up</Link>
//         </p>
//       </form>
//     </div>
//   );
// }






// src/pages/auth/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import axios from "axios";
import "../../styles/Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginEmail } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // ✅ Step 1: Verify user’s role first
      const verifyRes = await axios.post("http://localhost:5000/api/users/verify-role", {
        email,
        role,
      });

      if (verifyRes.status === 200) {
        // ✅ Step 2: Proceed with Firebase login
        const userCredential = await loginEmail(email, password);
        const user = userCredential.user;

        // ✅ Step 3: Save info locally
        localStorage.setItem("userEmail", user.email);
        localStorage.setItem("userRole", role);

        // ✅ Step 4: One-time redirect flag so Home is accessible afterwards
        sessionStorage.setItem("fromLogin", "true");

        // ✅ Step 5: Redirect based on verified role
        setSuccess("✅ Login successful! Redirecting...");
        setTimeout(() => {
          navigate(role === "tpo" ? "/tpo" : "/student");
        }, 1000);
      }
    } catch (err) {
      console.error("❌ Login Error:", err);
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.code === "auth/wrong-password") {
        setError("Incorrect password. Please try again.");
      } else if (err.code === "auth/user-not-found") {
        setError("No account found with this email. Please sign up.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {/* 🚨 Popup Alert (Error) */}
        {error && (
          <div className="popup error-popup">
            <span>⚠️ {error}</span>
          </div>
        )}

        {/* ✅ Popup Alert (Success) */}
        {success && (
          <div className="popup success-popup">
            <span>🎉 {success}</span>
          </div>
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* 🎓 Role Selector */}
        <select value={role} onChange={(e) => setRole(e.target.value)} required>
          <option value="student">🎓 Student</option>
          <option value="tpo">🏢 TPO (Placement Officer)</option>
        </select>

        <button type="submit" disabled={loading}>
          {loading ? "⏳ Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}
