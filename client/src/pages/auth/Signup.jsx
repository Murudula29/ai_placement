


// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import "../../styles/Signup.css";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { signupEmail, loginWithGoogle } = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       await signupEmail(name, email, password);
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
//         setError("Google signup popup was closed before completing.");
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
//         <h2>Sign Up</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />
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

//         <button type="submit">Sign Up</button>
//         <button type="button" className="google-btn" onClick={handleGoogle}>
//           Sign Up with Google
//         </button>

//         <p>
//           Already have an account? <Link to="/login">Log In</Link>
//         </p>
//       </form>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Signup.css";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student"); // ✅ Added role field
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { signupEmail, loginWithGoogle } = useAuth();

//   // ✅ Backend sync with role
//   const syncUserWithDB = async (name, email, role) => {
//     try {
//       await axios.post("http://localhost:5000/api/users/sync", {
//         name,
//         email,
//         role,
//       });
//     } catch (err) {
//       console.error("❌ Backend sync failed:", err.message);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       await signupEmail(name, email, password);
//       await syncUserWithDB(name, email, role);
//       navigate(role === "tpo" ? "/tpo" : "/student");
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Sign Up</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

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

//         {/* ✅ Role selector */}
//         <select value={role} onChange={(e) => setRole(e.target.value)} required>
//           <option value="student">🎓 Student</option>
//           <option value="tpo">🏢 TPO (Placement Officer)</option>
//         </select>

//         <button type="submit">Sign Up</button>

//         <button type="button" className="google-btn" onClick={loginWithGoogle}>
//           Sign Up with Google
//         </button>

//         <p>
//           Already have an account? <Link to="/login">Log In</Link>
//         </p>
//       </form>
//     </div>
//   );
// }



// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Signup.css";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { signupEmail, loginWithGoogle } = useAuth();

//   // ✅ Sync user and assign role
//   const syncUserWithDB = async (name, email, role) => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/users/sync", {
//         name,
//         email,
//         role,
//       });
//       return res.data.user;
//     } catch (err) {
//       console.error("❌ Backend sync failed:", err.response?.data?.error);
//       setError(err.response?.data?.error || "Signup failed. Try again.");
//       return null;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     try {
//       await signupEmail(name, email, password);
//       const user = await syncUserWithDB(name, email, role);
//       if (user) {
//         navigate(role === "tpo" ? "/tpo" : "/student");
//       }
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Create Account</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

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

//         <button type="submit">Sign Up</button>

//         <button
//           type="button"
//           className="google-btn"
//           onClick={loginWithGoogle}
//         >
//           Sign Up with Google
//         </button>

//         <p>
//           Already have an account? <Link to="/login">Log In</Link>
//         </p>
//       </form>
//     </div>
//   );
// }









// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "../../auth/AuthContext";
// import axios from "axios";
// import "../../styles/Signup.css";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("student");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();
//   const { signupEmail } = useAuth();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       // ✅ Step 1: Firebase signup
//       await signupEmail(name, email, password);

//       // ✅ Step 2: Sync with backend (create user + lock role)
//       const res = await axios.post("http://localhost:5000/api/users/sync", {
//         name,
//         email,
//         role,
//       });

//       const user = res.data.user;

//       // ✅ Step 3: Store user info locally
//       localStorage.setItem("userRole", user.role);
//       localStorage.setItem("userEmail", user.email);
//       localStorage.setItem("userName", user.name);

//       // ✅ Step 4: Redirect by role
//       if (user.role === "tpo") navigate("/tpo");
//       else navigate("/student");
//     } catch (err) {
//       setError(err.response?.data?.error || "❌ Signup failed. Try again.");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSubmit}>
//         <h2>Sign Up</h2>
//         {error && <div className="error">{error}</div>}

//         <input
//           type="text"
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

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

//         <button type="submit">Sign Up</button>

//         <p>
//           Already have an account? <Link to="/login">Log In</Link>
//         </p>
//       </form>
//     </div>
//   );
// }







// src/pages/auth/Signup.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import axios from "axios";
import "../../styles/Signup.css";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { signupEmail } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // ✅ Step 1: Firebase signup
      await signupEmail(name, email, password);

      // ✅ Step 2: Sync with backend (create user + lock role)
      const res = await axios.post("http://localhost:5000/api/users/sync", {
        name,
        email,
        role,
      });

      const user = res.data.user;

      // ✅ Step 3: Store user info locally
      localStorage.setItem("userRole", user.role);
      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("userName", user.name);

      // ✅ Step 4: Flag that we are coming from login/signup for one-time redirect
      sessionStorage.setItem("fromLogin", "true");

      // ✅ Step 5: Redirect by role
      if (user.role === "tpo") navigate("/tpo");
      else navigate("/student");
    } catch (err) {
      setError(err.response?.data?.error || "❌ Signup failed. Try again.");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>
        {error && <div className="error">{error}</div>}

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        >
          <option value="student">🎓 Student</option>
          <option value="tpo">🏢 TPO (Placement Officer)</option>
        </select>

        <button type="submit">Sign Up</button>

        <p>
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </form>
    </div>
  );
}
