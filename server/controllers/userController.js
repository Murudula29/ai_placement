// const User = require("../models/User");

// /**
//  * ✅ Create or update user in MongoDB
//  * Used during signup or login sync
//  */
// exports.syncUser = async (req, res) => {
//   try {
//     const { name, email, role = "student" } = req.body;

//     if (!email || !name) {
//       return res.status(400).json({ error: "Name and email are required." });
//     }

//     // Check if user exists
//     let user = await User.findOne({ email });

//     if (!user) {
//       // Create a new user if not found
//       user = await User.create({ name, email, role });
//       console.log(`🆕 New user created: ${email} (${role})`);
//     } else {
//       // Update role or name if already exists
//       user.name = name;
//       if (role && user.role !== role) {
//         user.role = role;
//       }
//       await user.save();
//       console.log(`🔄 User updated: ${email} (${user.role})`);
//     }

//     return res.status(200).json({
//       message: "✅ User synced successfully",
//       user,
//     });
//   } catch (error) {
//     console.error("❌ Error syncing user:", error);
//     res.status(500).json({ error: "Server error while syncing user" });
//   }
// };

// /**
//  * ✅ Get user role by email
//  * Used after login to redirect based on role
//  */
// exports.getUserRole = async (req, res) => {
//   try {
//     const email = req.params.email;
//     const user = await User.findOne({ email });

//     if (!user)
//       return res.status(404).json({ error: "User not found. Please sign up first." });

//     return res.status(200).json({ role: user.role });
//   } catch (error) {
//     console.error("❌ Error fetching user role:", error);
//     res.status(500).json({ error: "Server error while fetching role" });
//   }
// };

// /**
//  * ✅ Optional: Get all users (for TPO dashboard view)
//  */
// exports.getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find().sort({ createdAt: -1 });
//     return res.status(200).json(users);
//   } catch (error) {
//     console.error("❌ Error fetching all users:", error);
//     res.status(500).json({ error: "Failed to fetch users." });
//   }
// };



// // controllers/userController.js
// const User = require("../models/User");

// // ✅ Sync user and assign fixed role
// exports.syncUser = async (req, res) => {
//   try {
//     const { email, name, role = "student" } = req.body;

//     if (!email) {
//       return res.status(400).json({ error: "Email is required" });
//     }

//     // Check if user already exists
//     let existingUser = await User.findOne({ email });

//     if (existingUser) {
//       // 🧠 Role mismatch protection
//       if (existingUser.role !== role) {
//         return res.status(403).json({
//           error: `You are registered as a ${existingUser.role.toUpperCase()}. You cannot log in as a ${role.toUpperCase()}.`,
//         });
//       }

//       return res.status(200).json({
//         message: "User already exists",
//         user: existingUser,
//       });
//     }

//     // 🆕 Create new user if not exists
//     const newUser = new User({ name, email, role });
//     await newUser.save();

//     res.status(201).json({
//       message: "User synced successfully",
//       user: newUser,
//     });
//   } catch (err) {
//     console.error("❌ Error syncing user:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };

// // ✅ Get user role
// exports.getUserRole = async (req, res) => {
//   try {
//     const { email } = req.params;
//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(404).json({ error: "User not found" });
//     }

//     res.status(200).json({ role: user.role });
//   } catch (err) {
//     console.error("❌ Error fetching user role:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };




// // controllers/userController.js
// const User = require("../models/User");

// /**
//  * ✅ Sync user with MongoDB
//  * - Creates new user if not existing
//  * - Returns existing user if role matches
//  * - Blocks role switching between student and tpo
//  */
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
//           error: `❌ This email is already registered as a ${existingUser.role.toUpperCase()}. You cannot change roles.`,
//         });
//       }

//       // ✅ Return existing user if same role
//       return res.status(200).json({
//         message: "User already exists with same role",
//         user: existingUser,
//       });
//     }

//     // ✅ Create new user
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

// /**
//  * ✅ Get user role by email
//  * Used by frontend to auto-redirect user to their dashboard
//  */
// exports.getUserRole = async (req, res) => {
//   try {
//     const { email } = req.params;

//     if (!email) {
//       return res.status(400).json({ error: "Email is required." });
//     }

//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(404).json({ error: "User not found." });
//     }

//     res.status(200).json({ role: user.role });
//   } catch (error) {
//     console.error("❌ Error fetching user role:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// };







// const User = require("../models/User");

// /**
//  * ✅ Signup Handler
//  * Sync user to DB and prevent role changes
//  */
// exports.syncUser = async (req, res) => {
//   try {
//     // 🟢 Debug Log – See what frontend sends
//     console.log("📩 Incoming signup data:", req.body);

//     const { email, name, role } = req.body;

//     if (!email || !role) {
//       console.warn("⚠️ Missing required fields:", { email, role });
//       return res.status(400).json({ error: "Email and role are required." });
//     }

//     const existingUser = await User.findOne({ email });

//     // If user exists already
//     if (existingUser) {
//       if (existingUser.role !== role) {
//         console.warn(
//           `🚫 Role conflict for ${email}: tried '${role}', existing '${existingUser.role}'`
//         );
//         return res.status(403).json({
//           error: `❌ This email is already registered as ${existingUser.role.toUpperCase()}. Please log in with that role.`,
//         });
//       }

//       console.log(`ℹ️ Existing user found for ${email}, same role.`);
//       return res.status(200).json({
//         message: "User already exists with the same role.",
//         user: existingUser,
//       });
//     }

//     // ✅ Create new user
//     const newUser = new User({ name, email, role });
//     await newUser.save();

//     console.log("✅ New user saved:", newUser);

//     res.status(201).json({
//       message: "✅ User created successfully.",
//       user: newUser,
//     });
//   } catch (error) {
//     console.error("❌ Error in syncUser:", error);

//     // If MongoDB validation or duplicate email
//     if (error.name === "ValidationError") {
//       return res.status(400).json({ error: error.message });
//     } else if (error.code === 11000) {
//       return res
//         .status(409)
//         .json({ error: "Email already registered. Please log in instead." });
//     }

//     res
//       .status(500)
//       .json({ error: "Internal server error. Please try again." });
//   }
// };

// /**
//  * ✅ Login Role Verification
//  * Confirms that user logs in with correct role
//  */
// exports.verifyLoginRole = async (req, res) => {
//   try {
//     const { email, role } = req.body;

//     console.log("🔐 Verifying login for:", email, "as", role);

//     if (!email || !role)
//       return res.status(400).json({ error: "Email and role are required." });

//     const user = await User.findOne({ email });

//     if (!user) {
//       console.warn("⚠️ Login failed - user not found:", email);
//       return res
//         .status(404)
//         .json({ error: "❌ No account found. Please sign up first." });
//     }

//     if (user.role !== role) {
//       console.warn(
//         `🚫 Role mismatch for ${email}: expected ${user.role}, got ${role}`
//       );
//       return res.status(403).json({
//         error: `❌ Role mismatch! This email is registered as ${user.role.toUpperCase()}, not ${role.toUpperCase()}.`,
//       });
//     }

//     console.log(`✅ Login verified for ${email} as ${role}`);
//     res.status(200).json({
//       message: "✅ Role verified successfully.",
//       user,
//     });
//   } catch (error) {
//     console.error("❌ Error verifying role:", error);
//     res.status(500).json({ error: "Internal server error. Please try again." });
//   }
// };





// controllers/userController.js
const User = require("../models/User");

// ✅ Signup or Sync User
exports.syncUser = async (req, res) => {
  try {
    const { email, name, role } = req.body;

    if (!email || !role)
      return res.status(400).json({ error: "Email and role are required." });

    let existingUser = await User.findOne({ email });

    if (existingUser) {
      // ❌ Prevent role switching
      if (existingUser.role !== role) {
        return res.status(403).json({
          error: `❌ This email is already registered as ${existingUser.role.toUpperCase()}. Please log in with that role.`,
        });
      }

      // ✅ Already exists with same role
      return res.status(200).json({
        message: "User already exists with same role",
        user: existingUser,
      });
    }

    // ✅ Create new user
    const newUser = new User({ name, email, role });
    await newUser.save();

    res.status(201).json({
      message: "✅ New user created successfully",
      user: newUser,
    });
  } catch (error) {
    console.error("❌ Error in syncUser:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ Role verification during login
exports.verifyLoginRole = async (req, res) => {
  try {
    const { email, role } = req.body;

    if (!email || !role)
      return res.status(400).json({ error: "Email and role are required." });

    const user = await User.findOne({ email });

    if (!user)
      return res
        .status(404)
        .json({ error: "User not found. Please sign up first." });

    if (user.role !== role) {
      return res.status(403).json({
        error: `❌ Role mismatch. You are registered as ${user.role.toUpperCase()}, not ${role.toUpperCase()}.`,
      });
    }

    res.status(200).json({ message: "✅ Role verified", user });
  } catch (error) {
    console.error("❌ Error verifying role:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
