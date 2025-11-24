// client/src/components/dashboard/tpo/StudentDetails.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentDetails() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/students");
        setStudents(res.data);
      } catch (err) {
        console.error("Error fetching students:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  if (loading) return <p className="p-6 text-gray-600">Loading student data...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold text-indigo-800 mb-6">Student Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-semibold mb-3 text-gray-700">All Students</h3>
          <ul className="max-h-96 overflow-y-auto divide-y divide-gray-200">
            {students.map((s) => (
              <li
                key={s._id}
                onClick={() => setSelected(s)}
                className={`p-2 cursor-pointer rounded hover:bg-indigo-50 ${
                  selected?._id === s._id ? "bg-indigo-100" : ""
                }`}
              >
                <p className="font-medium text-gray-800">{s.name}</p>
                <p className="text-xs text-gray-500">{s.rollno}</p>
              </li>
            ))}
          </ul>
        </div>

        {selected && (
          <div className="col-span-2 bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-indigo-700 mb-4">Profile Overview</h3>
            <div className="space-y-3 text-gray-700">
              <p><span className="font-medium">Name:</span> {selected.name}</p>
              <p><span className="font-medium">Roll No:</span> {selected.rollno}</p>
              <p><span className="font-medium">Department:</span> {selected.department}</p>
              <p><span className="font-medium">CGPA:</span> {selected.cgpa}</p>
              <p><span className="font-medium">Email:</span> {selected.emailid}</p>
              <p><span className="font-medium">Resume Score:</span> {selected.resumeScore ?? "Not Uploaded"}</p>

              {selected.resumeUrl && (
                <a
                  href={selected.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 underline"
                >
                  View Resume
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
