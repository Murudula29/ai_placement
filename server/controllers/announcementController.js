const Announcement = require("../models/Announcement");

// ➕ Add new announcement
exports.addAnnouncement = async (req, res) => {
  try {
    const newA = new Announcement({ text: req.body.text });
    await newA.save();
    res.json({ success: true, announcement: newA });
  } catch (err) {
    console.error("Error adding announcement:", err);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

// 📄 Get all announcements
exports.getAnnouncements = async (req, res) => {
  try {
    const all = await Announcement.find().sort({ createdAt: -1 });
    res.json(all);
  } catch (err) {
    console.error("Error fetching announcements:", err);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};
