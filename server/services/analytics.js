// server/services/analytics.js

const Application = require("../models/Application");

/**
 * Returns key placement stats to summarize student progress and drives.
 * Used by the chatbot when a user asks about placement stats or top companies.
 */
exports.getPlacementSummary = async () => {
  try {
    // Total applications
    const totalApplications = await Application.countDocuments();

    // Applications grouped by status
    const placed = await Application.countDocuments({ status: "Placed" });
    const shortlisted = await Application.countDocuments({ status: "Shortlisted" });
    const rejected = await Application.countDocuments({ status: "Rejected" });
    const pending = totalApplications - (placed + shortlisted + rejected);

    // Top companies by number of applications
    const topCompanies = await Application.aggregate([
      { $group: { _id: "$companyName", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    return {
      totalApplications,
      placed,
      shortlisted,
      rejected,
      pending,
      topCompanies,
    };
  } catch (err) {
    console.error("❌ Error in getPlacementSummary:", err);
    return {
      totalApplications: 0,
      placed: 0,
      shortlisted: 0,
      rejected: 0,
      pending: 0,
      topCompanies: [],
    };
  }
};
