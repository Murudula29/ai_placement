import React, { useEffect, useState } from "react";
import { fetchBadges } from "../../../services/achievementsService"; // ✅ Correct relative path (3 levels up)

export default function Achievements() {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🆔 Your actual MongoDB user _id
  const userId = "67a3f02e29bcf4e8890b12f5";

  // 🔁 Fetch badges from MongoDB
  const loadBadges = async () => {
    try {
      const res = await fetchBadges(userId);
      setBadges(res || []);
    } catch (err) {
      console.error("❌ Failed to load badges:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBadges();

    // 🕒 Optional: auto-refresh every 10s to keep dashboard live
    const interval = setInterval(loadBadges, 10000);
    return () => clearInterval(interval);
  }, [userId]);

  if (loading) {
    return (
      <p className="text-center text-gray-500 mt-10">
        ⏳ Loading your achievements...
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">
        🏆 Achievements & Badges
      </h2>

      {badges.length === 0 ? (
        <p className="text-center text-gray-500 italic mt-6">
          No badges yet — complete roadmap, quizzes, or mock interviews to
          unlock achievements 🎯
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((b, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl shadow hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-3">{b.icon || "🏅"}</div>
              <h4 className="text-lg font-semibold text-gray-800">{b.title}</h4>
              <p className="text-sm text-gray-600 mb-2">
                {b.description || "Achievement unlocked!"}
              </p>
              <span className="text-xs text-gray-500">
                🗓 Earned on{" "}
                {b.date
                  ? new Date(b.date).toLocaleDateString()
                  : "Unknown date"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
