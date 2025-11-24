//overviewRoutes.js
const express = require("express");
const router = express.Router();
const {
  saveAchievement,
  getAchievements,
  deleteAchievement,
} = require("../controllers/overviewController");

// 🟢 Save new achievement
router.post("/save", saveAchievement);

// 🔵 Get achievements for one student
router.get("/:studentId", getAchievements);

// 🔴 Delete achievement
router.delete("/:id", deleteAchievement);

module.exports = router;
