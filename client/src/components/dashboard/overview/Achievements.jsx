import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Achievements({ studentId }) {
  const [badges, setBadges] = useState([]);
  const [resumeScore, setResumeScore] = useState(0);
  const [cgpa, setCgpa] = useState(0);
  const [completedSkills, setCompletedSkills] = useState(0);
  const [totalSkills, setTotalSkills] = useState(0);
  const [avgQuizScore, setAvgQuizScore] = useState(0);
  const [avgMockScore, setAvgMockScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAchievements() {
      try {
        const { data } = await axios.get(`/api/overview/${studentId}`);
        if (data) {
          setBadges(data.badges || []);
          setResumeScore(data.resumeScore || 0);
          setCgpa(data.cgpa || 0);
          setCompletedSkills(data.completedSkills || 0);
          setTotalSkills(data.totalSkills || 0);
          setAvgQuizScore(data.avgQuizScore || 0);
          setAvgMockScore(data.avgMockScore || 0);
        }
      } catch (err) {
        console.error("Error fetching achievements:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAchievements();
  }, [studentId]);

  if (loading)
    return <p className="text-center mt-8 text-gray-500">Loading Achievements...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
        🏆 Achievements & Performance Dashboard
      </h2>

      {/* 📊 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
        <StatCard title="Resume Score" value={`${resumeScore}%`} color="indigo" />
        <StatCard title="CGPA" value={cgpa.toFixed(2)} color="emerald" />
        <StatCard
          title="Skills Completed"
          value={`${completedSkills}/${totalSkills}`}
          color="purple"
        />
        <StatCard title="Quiz Avg" value={`${avgQuizScore.toFixed(1)}%`} color="orange" />
        <StatCard
          title="Mock Interview Avg"
          value={`${avgMockScore.toFixed(1)}%`}
          color="cyan"
        />
      </div>

      {/* 🏅 Badge Grid */}
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Your Badges</h3>
      {badges.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((b, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl shadow hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-3">{b.icon || "🏅"}</div>
              <h4 className="text-lg font-semibold text-gray-800">{b.title}</h4>
              <p className="text-sm text-gray-600 mb-2">{b.description}</p>
              <span className="text-xs text-gray-500">
                🗓 Earned on {b.date ? new Date(b.date).toLocaleDateString() : "—"}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 italic mt-6">
          No badges yet — complete roadmap, quizzes, and mock interviews to unlock
          achievements 🎯
        </p>
      )}
    </div>
  );
}

// 🌈 Stat Card Component
function StatCard({ title, value, color }) {
  const colorMap = {
    indigo: "from-indigo-100 to-indigo-200 text-indigo-700",
    purple: "from-purple-100 to-purple-200 text-purple-700",
    cyan: "from-cyan-100 to-cyan-200 text-cyan-700",
    orange: "from-orange-100 to-orange-200 text-orange-700",
    emerald: "from-emerald-100 to-emerald-200 text-emerald-700",
  };

  return (
    <div
      className={`p-4 rounded-2xl bg-gradient-to-br ${colorMap[color]} text-center shadow-md`}
    >
      <h3 className="text-sm font-medium text-gray-700">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}
