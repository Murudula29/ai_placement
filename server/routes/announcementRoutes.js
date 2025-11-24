const express = require("express");
const router = express.Router();
const {
  addAnnouncement,
  getAnnouncements,
} = require("../controllers/announcementController");

// Routes
router.post("/", addAnnouncement);
router.get("/", getAnnouncements);

module.exports = router;
