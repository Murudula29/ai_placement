import React from "react";

const SummaryReports = () => {
  const reportData = [
    { dept: "CSE", placed: 45, unplaced: 5 },
    { dept: "ECE", placed: 38, unplaced: 7 },
    { dept: "MECH", placed: 28, unplaced: 12 },
    { dept: "CIVIL", placed: 22, unplaced: 18 },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
        📄 Summary Reports
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 shadow-md rounded-xl overflow-hidden">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-3 px-4 text-sm font-semibold">Department</th>
              <th className="py-3 px-4 text-sm font-semibold">Placed</th>
              <th className="py-3 px-4 text-sm font-semibold">Unplaced</th>
              <th className="py-3 px-4 text-sm font-semibold">Placement %</th>
            </tr>
          </thead>
          <tbody className="bg-white text-gray-700">
            {reportData.map((row, index) => (
              <tr
                key={index}
                className="text-center hover:bg-blue-50 transition"
              >
                <td className="py-3 px-4 border-t">{row.dept}</td>
                <td className="py-3 px-4 border-t">{row.placed}</td>
                <td className="py-3 px-4 border-t">{row.unplaced}</td>
                <td className="py-3 px-4 border-t font-semibold text-blue-600">
                  {((row.placed / (row.placed + row.unplaced)) * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-gray-500 mt-6 text-sm text-center">
        Graphs and charts can be integrated later for detailed visualization.
      </p>
    </div>
  );
};

export default SummaryReports;
