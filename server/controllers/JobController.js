const Job = require("../models/Job");

// ✅ Get all jobs
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error("❌ Error fetching jobs:", error.message);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
};

// ✅ Create a new job (TPO posts job)
exports.createJob = async (req, res) => {
  try {
    const { companyName, role, ctc, stipend, eligibilityCriteria, description } = req.body;

    // 🧩 Validation check
    if (!companyName || !role || !ctc || !eligibilityCriteria || !description) {
      return res.status(400).json({
        success: false,
        message: "All required fields (companyName, role, ctc, eligibilityCriteria, description) must be provided.",
      });
    }

    const newJob = new Job({
      companyName,
      role,
      ctc,
      stipend,
      eligibilityCriteria,
      description,
    });

    await newJob.save();

    res.status(201).json({
      success: true,
      message: "✅ Job added successfully",
      job: newJob,
    });
  } catch (error) {
    console.error("❌ Error adding job:", error.message);
    res.status(400).json({ success: false, message: "Error adding job", error: error.message });
  }
};

// ✅ Delete a job
exports.deleteJob = async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    res.status(200).json({ success: true, message: "🗑️ Job deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting job:", error.message);
    res.status(500).json({ success: false, message: "Error deleting job", error: error.message });
  }
};
