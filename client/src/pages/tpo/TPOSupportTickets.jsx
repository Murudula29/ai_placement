import React, { useEffect, useState } from "react";
import axios from "axios";

export default function TPOSupportTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all tickets from backend
  const fetchTickets = async () => {
    try {
      setError("");
      const res = await axios.get("http://localhost:5000/api/tickets");

      // Sort: Pending tickets first
      const sorted = res.data.sort((a, b) =>
        a.status === "Pending" ? -1 : 1
      );

      setTickets(sorted);
    } catch (err) {
      console.error("Error fetching tickets:", err);
      setError("Failed to load tickets.");
    } finally {
      setLoading(false);
    }
  };

  // Resolve ticket
  const resolveTicket = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/resolve/${id}`);
      fetchTickets(); // Refresh table
    } catch (err) {
      console.error("Error resolving ticket:", err);
      alert("Failed to resolve ticket.");
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          📩 Support Tickets
        </h2>
        <p className="text-gray-600 mb-6">
          Manage student contact messages & support issues.
        </p>

        {loading && (
          <p className="text-center text-gray-500">Loading tickets...</p>
        )}

        {error && (
          <p className="text-center text-red-500 mb-4">{error}</p>
        )}

        {!loading && tickets.length === 0 && (
          <p className="text-center text-gray-500">No tickets found.</p>
        )}

        {!loading && tickets.length > 0 && (
          <div className="overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-purple-100 text-purple-800">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Message</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {tickets.map((t) => (
                  <tr key={t._id} className="border-b hover:bg-gray-50 transition">
                    <td className="p-3">{t.name}</td>
                    <td className="p-3">{t.email}</td>
                    <td className="p-3 w-1/2">{t.message}</td>

                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          t.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>

                    <td className="p-3">
                      {t.status === "Pending" ? (
                        <button
                          onClick={() => resolveTicket(t._id)}
                          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                        >
                          Resolve
                        </button>
                      ) : (
                        <span className="text-green-600 font-semibold">
                          ✔ Resolved
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
