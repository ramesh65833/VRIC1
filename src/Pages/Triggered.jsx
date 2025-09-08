import React from "react";
import { Plus } from "lucide-react";

const Triggered = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-4xl font-bold text-gray-900">⚡ Trigger Dashboard</h2>
        {/* Floating Action Button */}
        <button className="flex items-center gap-2 px-5 py-3 bg-[#d97925] text-white rounded-full shadow-lg hover:bg-[#b55d18]">
          <Plus size={18} /> New Trigger
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-8 rounded-xl shadow-md border mb-10">
        <h3 className="text-lg font-bold text-gray-800 border-b pb-3 mb-6">
          Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <input
            placeholder="Client Name"
            className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#d97925]"
          />
          <input
            type="date"
            className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#d97925]"
          />
          <input
            type="date"
            className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#d97925]"
          />
        </div>
        <div className="flex gap-4 mt-6">
          <button className="px-6 py-2 bg-[#d97925] text-white rounded-md shadow hover:bg-[#b55d18]">
            Generate Report
          </button>
          <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100">
            Reset
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white p-6 rounded-xl shadow-md border">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Trigger Records</h3>
          <button className="px-4 py-2 bg-[#d97925] text-white rounded-md shadow hover:bg-[#b55d18]">
            Export
          </button>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border">#</th>
              <th className="p-3 border">Client</th>
              <th className="p-3 border">Date</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((i) => (
              <tr key={i} className="odd:bg-white even:bg-gray-50 hover:bg-gray-100">
                <td className="p-3 border">{i}</td>
                <td className="p-3 border">Client {i}</td>
                <td className="p-3 border">2025-09-04</td>
                <td className="p-3 border">
                  <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700 font-semibold">
                    Success
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Triggered;
