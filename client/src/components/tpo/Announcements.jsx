import React, { useState, useEffect } from "react";
import axios from "axios";

const Announcements = () => {
  const [announcement, setAnnouncement] = useState("");
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all announcements
  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/announcements");
      setAnnouncements(res.data);
    } catch (error) {
      console.error("Error fetching announcements:", error);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Post a new announcement
  const handlePost = async () => {
    if (!announcement.trim()) return alert("Please write an announcement!");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/announcements", {
        text: announcement,
      });
      setAnnouncement("");
      fetchAnnouncements(); // refresh after posting
    } catch (error) {
      console.error("Error posting announcement:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
          * {
            box-sizing: border-box;
          }
          body {
            font-family: 'Poppins', sans-serif;
          }
          ::-webkit-scrollbar {
            width: 8px;
          }
          ::-webkit-scrollbar-thumb {
            background: #a78bfa;
            border-radius: 10px;
          }
        `}
      </style>

      <div style={styles.card}>
        <h2 style={styles.title}>📢 Announcements</h2>
        <textarea
          style={styles.textarea}
          placeholder="Write an announcement..."
          value={announcement}
          onChange={(e) => setAnnouncement(e.target.value)}
        />
        <button style={styles.button} onClick={handlePost} disabled={loading}>
          {loading ? "Posting..." : "Post Announcement"}
        </button>
      </div>

      <div style={styles.list}>
        {announcements.length === 0 ? (
          <p style={styles.noAnnouncements}>No announcements yet.</p>
        ) : (
          announcements.map((a) => (
            <div key={a._id} style={styles.item}>
              <p style={styles.text}>{a.text}</p>
              <small style={styles.date}>
                {new Date(a.createdAt).toLocaleString()}
              </small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// 🎨 Inline styles
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom right, #f5f7ff, #ffffff)",
    padding: "40px 20px",
    fontFamily: "Poppins, sans-serif",
  },
  card: {
    background: "#ffffff",
    maxWidth: "700px",
    margin: "0 auto 40px",
    padding: "25px",
    borderRadius: "18px",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.07)",
    transition: "all 0.3s ease",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: "600",
    color: "#4c1d95",
    marginBottom: "15px",
  },
  textarea: {
    width: "100%",
    height: "110px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    padding: "12px",
    fontSize: "1rem",
    resize: "none",
    outline: "none",
    transition: "0.2s",
  },
  button: {
    marginTop: "15px",
    background: "linear-gradient(90deg, #4f46e5, #9333ea)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 20px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  list: {
    maxWidth: "700px",
    margin: "0 auto",
  },
  item: {
    background: "#fff",
    borderRadius: "15px",
    padding: "15px 20px",
    marginBottom: "15px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.05)",
    transition: "0.3s ease",
  },
  text: {
    color: "#1e1e1e",
    fontSize: "1.05rem",
    marginBottom: "6px",
  },
  date: {
    fontSize: "0.85rem",
    color: "#6b7280",
  },
  noAnnouncements: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "1rem",
    padding: "20px 0",
  },
};

export default Announcements;
