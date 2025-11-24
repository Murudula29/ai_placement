const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// 📊 Overall summary (updated)
router.get("/summary", async (req, res) => {
  try {
    const applications = await Application.find();

    // ✅ Count all Placed + Shortlisted as filled seats
    const placed = applications.filter(a =>
      ["Placed", "Shortlisted"].includes(a.status)
    ).length;

    const totalApplied = applications.length;
    const offers = applications.filter(a => a.status === "Offer").length;
    const companies = new Set(applications.map(a => a.company)).size;
    const avgCTC =
      applications.reduce((acc, a) => acc + (a.ctc || 0), 0) /
      (applications.filter(a => a.ctc).length || 1);

    res.json({
      placed,
      offers,
      companies,
      avgCTC: avgCTC.toFixed(1),
      totalApplied,
    });
  } catch (err) {
    console.error("❌ Analytics Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// 🧭 Department-wise placement chart data
router.get("/department", async (req, res) => {
  try {
    const apps = await Application.find();
    const deptStats = {};

    apps.forEach((a) => {
      if (!deptStats[a.department])
        deptStats[a.department] = { placed: 0, total: 0 };
      deptStats[a.department].total++;
      if (["Placed", "Shortlisted"].includes(a.status)) deptStats[a.department].placed++;
    });

    const data = Object.keys(deptStats).map((dept) => ({
      department: dept,
      placed: deptStats[dept].placed,
      total: deptStats[dept].total,
      percent: ((deptStats[dept].placed / deptStats[dept].total) * 100).toFixed(1),
    }));

    res.json(data);
  } catch (err) {
    console.error("❌ Department Analytics Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
