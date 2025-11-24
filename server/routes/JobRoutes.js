const express = require("express");
const router = express.Router();
const {
  getAllJobs,
  createJob,
  deleteJob,
} = require("../controllers/JobController");

// ✅ Fetch all jobs
router.get("/", getAllJobs);

// ✅ Add a new job
router.post("/", createJob);

// ✅ Delete a job by ID
router.delete("/:id", deleteJob);

module.exports = router;
