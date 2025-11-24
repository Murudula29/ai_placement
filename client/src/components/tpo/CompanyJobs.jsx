import React, { useState, useEffect } from "react";
import axios from "axios";

const CompanyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [job, setJob] = useState({
    companyName: "",
    role: "",
    location: "",
    ctc: "",
    stipend: "",
    eligibilityCriteria: "",
    description: "",
  });

  const BASE_URL = "http://localhost:5000/api/jobs";

  // ✅ Fetch all jobs
  const fetchJobs = async () => {
    try {
      const res = await axios.get(BASE_URL);
      setJobs(res.data);
    } catch (err) {
      console.error("❌ Error fetching jobs:", err);
    }
  };

  // ✅ Add new job
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(BASE_URL, job);
      alert(res.data.message || "✅ Job added successfully!");
      setJob({
        companyName: "",
        role: "",
        location: "",
        ctc: "",
        stipend: "",
        eligibilityCriteria: "",
        description: "",
      });
      fetchJobs();
    } catch (err) {
      alert("❌ Failed to add job. Check backend.");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="container mt-4 p-4 bg-white rounded shadow-sm">
      <h2 className="mb-4 text-primary fw-bold">Company & Jobs</h2>

      {/* ✅ Job Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          placeholder="Company Name"
          className="form-control mb-2"
          value={job.companyName}
          onChange={(e) => setJob({ ...job, companyName: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Role"
          className="form-control mb-2"
          value={job.role}
          onChange={(e) => setJob({ ...job, role: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Location"
          className="form-control mb-2"
          value={job.location}
          onChange={(e) => setJob({ ...job, location: e.target.value })}
        />
        <input
          type="text"
          placeholder="CTC (LPA)"
          className="form-control mb-2"
          value={job.ctc}
          onChange={(e) => setJob({ ...job, ctc: e.target.value })}
        />
        <input
          type="text"
          placeholder="Stipend (₹)"
          className="form-control mb-2"
          value={job.stipend}
          onChange={(e) => setJob({ ...job, stipend: e.target.value })}
        />
        <input
          type="text"
          placeholder="Eligibility Criteria"
          className="form-control mb-2"
          value={job.eligibilityCriteria}
          onChange={(e) =>
            setJob({ ...job, eligibilityCriteria: e.target.value })
          }
        />
        <textarea
          placeholder="Job Description"
          className="form-control mb-3"
          rows="3"
          value={job.description}
          onChange={(e) => setJob({ ...job, description: e.target.value })}
        />

        <button className="btn btn-success w-100">Add Job</button>
      </form>

      {/* ✅ Job List Section */}
      <h4 className="text-primary fw-semibold mb-3">Available Jobs</h4>
      <div>
        {jobs.length > 0 ? (
          jobs.map((j, index) => (
            <div
              key={index}
              className="border rounded p-3 mb-3"
              style={{
                backgroundColor: "#f8f9fa",
                borderLeft: "4px solid #4f46e5",
              }}
            >
              <h5 className="mb-1">
                <strong>{j.companyName}</strong> – {j.role}
              </h5>
              <p className="mb-1 text-secondary small">
                {j.location ? j.location : ""}
              </p>
              <p className="mb-1">
                <strong>CTC:</strong> {j.ctc || "N/A"} LPA{" "}
                <strong>| Stipend:</strong> {j.stipend || "N/A"}
              </p>
              <p className="mb-0">
                <strong>Eligibility:</strong>{" "}
                {j.eligibilityCriteria || "Not specified"}
              </p>
            </div>
          ))
        ) : (
          <p className="text-muted">No jobs available.</p>
        )}
      </div>
    </div>
  );
};

export default CompanyJobs;
