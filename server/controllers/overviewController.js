//overviewController.js
const Achievement = require("../models/Achievement");
const Resume = require("../models/Resume");
const Roadmap = require("../models/Roadmap");
const QuizAnswer = require("../models/QuizAnswer");
const MockInterview = require("../models/MockInterview");

// 🟣 Fetch Achievements (All Data in One)
exports.getAchievements = async (req, res) => {
  try {
    const { studentId } = req.params; // Use studentId from route param

    // ✅ Fetch all achievements for this student
    const badges = await Achievement.find({ userId: studentId }).sort({ createdAt: -1 });

    // ✅ Fetch resume data (to get readinessScore, cgpa, etc.)
    const resume = await Resume.findOne({ rollNo: studentId }) || {}; // If rollNo == studentId

    // ✅ Fetch roadmap skills (completed skills etc.)
    const roadmap = await Roadmap.find({ studentId });
    const completedSkills = roadmap.length; // all skills listed considered completed for now
    const totalSkills = roadmap.length;

    // ✅ Fetch quiz attempts and compute average score
    const quizAttempts = await QuizAnswer.find({ studentId });
    const avgQuizScore =
      quizAttempts.length > 0
        ? quizAttempts.reduce((a, c) => a + (c.score || 0), 0) / quizAttempts.length
        : 0;

    // ✅ Fetch mock interview feedback and compute performance
    const mocks = await MockInterview.find({ studentId });
    const avgMockScore =
      mocks.length > 0
        ? mocks.reduce((a, c) => a + (c.score || 0), 0) / mocks.length
        : 0;

    // ✅ Respond with all metrics
    res.json({
      studentId,
      resumeScore: resume.readinessScore || 0,
      cgpa: resume.cgpa || 0,
      completedSkills,
      totalSkills,
      avgQuizScore,
      avgMockScore,
      badges,
    });
  } catch (err) {
    console.error("❌ Error fetching achievements:", err);
    res.status(500).json({ error: "Failed to fetch achievements" });
  }
};

// 🟢 Save new Achievement
exports.saveAchievement = async (req, res) => {
  try {
    const { userId, title, description, icon, score } = req.body;

    if (!userId || !title) {
      return res.status(400).json({ error: "Missing userId or title" });
    }

    // Prevent duplicate achievements
    const exists = await Achievement.findOne({ userId, title });
    if (exists) return res.json({ message: "Already exists", badge: exists });

    const badge = await Achievement.create({
      userId,
      title,
      description,
      icon,
      score,
    });

    res.json({ success: true, badge });
  } catch (err) {
    console.error("❌ Error saving achievement:", err);
    res.status(500).json({ error: "Failed to save achievement" });
  }
};

// 🔴 Delete an Achievement
exports.deleteAchievement = async (req, res) => {
  try {
    const { id } = req.params;
    await Achievement.findByIdAndDelete(id);
    res.json({ success: true });
  } catch (err) {
    console.error("❌ Error deleting achievement:", err);
    res.status(500).json({ error: "Failed to delete achievement" });
  }
};
