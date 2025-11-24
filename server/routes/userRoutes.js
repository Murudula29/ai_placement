// const express = require("express");
// const {
//   syncUser,
//   getUserRole,
//   getAllUsers,
// } = require("../controllers/userController");

// const router = express.Router();

// // ✅ Create or update user (used during signup/login)
// router.post("/sync", syncUser);

// // ✅ Get role by email (used during login redirect)
// router.get("/role/:email", getUserRole);

// // ✅ Optional: Get all users (for TPO management view)
// router.get("/", getAllUsers);

// module.exports = router;



// const express = require("express");
// const router = express.Router();
// const { syncUser, getUserRole } = require("../controllers/userController");

// /**
//  * @route   POST /api/users/sync
//  * @desc    Sync user info (signup/login) with MongoDB
//  *          If the email already exists, verifies that role matches
//  */
// router.post("/sync", syncUser);

// /**
//  * @route   GET /api/users/role/:email
//  * @desc    Get user role by email (for login redirects)
//  */
// router.get("/role/:email", getUserRole);

// module.exports = router;




// // routes/userRoutes.js
// const express = require("express");
// const router = express.Router();
// const { syncUser, verifyLoginRole } = require("../controllers/userController");

// router.post("/sync", syncUser); // Signup
// router.post("/verify-role", verifyLoginRole); // Login role verification

// module.exports = router;





// // controllers/userController.js
// const User = require("../models/User");

// exports.syncUser = async (req, res) => {
//   try {
//     const { email, name, role } = req.body;

//     if (!email || !role) {
//       return res.status(400).json({ error: "Email and role are required." });
//     }

//     // Check if user already exists
//     let existingUser = await User.findOne({ email });

//     if (existingUser) {
//       // ❌ Prevent role change
//       if (existingUser.role !== role) {
//         return res.status(403).json({
//           error: `❌ This email is already registered as a ${existingUser.role.toUpperCase()}. Please log in with that role.`,
//         });
//       }

//       // ✅ Return existing user if same role
//       return res.status(200).json({
//         message: "User already exists with same role",
//         user: existingUser,
//       });
//     }

//     // ✅ New user creation
//     const newUser = new User({ name, email, role });
//     await newUser.save();

//     res.status(201).json({
//       message: "✅ New user created successfully",
//       user: newUser,
//     });
//   } catch (error) {
//     console.error("❌ Error in syncUser:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // ✅ Login Role Verification
// exports.verifyLoginRole = async (req, res) => {
//   try {
//     const { email, role } = req.body;

//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(404).json({ error: "User not found. Please sign up first." });
//     }

//     if (user.role !== role) {
//       return res.status(403).json({
//         error: `❌ Role mismatch. You are registered as ${user.role.toUpperCase()}, not ${role.toUpperCase()}.`,
//       });
//     }

//     res.status(200).json({ message: "✅ Role verified", user });
//   } catch (error) {
//     console.error("❌ Error verifying role:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };



// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const { syncUser, verifyLoginRole } = require("../controllers/userController");

// ✅ Signup route
router.post("/sync", syncUser);

// ✅ Login verification route
router.post("/verify-role", verifyLoginRole);

module.exports = router;
