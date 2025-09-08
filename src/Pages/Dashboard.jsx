import React from "react";

const Dashboard = () => {
  const stats = [
    { title: "Total Clients", value: "120" },
    { title: "Active Projects", value: "45" },
    { title: "Processed", value: "300" },
    { title: "Pending", value: "15" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 to-gray-100 p-10">
      <h2 className="text-4xl font-extrabold text-gray-800 mb-12">
        🌟 Neumorphic Dashboard
      </h2>

      {/* Circular Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="w-40 h-40 mx-auto rounded-full flex flex-col items-center justify-center 
              shadow-[8px_8px_16px_#c5c5c5,-8px_-8px_16px_#ffffff] 
              hover:shadow-[inset_8px_8px_16px_#c5c5c5,inset_-8px_-8px_16px_#ffffff]
              transition-all"
          >
            <p className="text-sm text-gray-600">{s.title}</p>
            <p className="text-2xl font-bold text-[#d97925]">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Neumorphic Filters */}
      <div className="bg-gray-100 p-12 rounded-3xl shadow-[9px_9px_20px_#c5c5c5,-9px_-9px_20px_#ffffff]">
        <h3 className="text-2xl font-bold text-gray-700 mb-8">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <input
            placeholder="Client Name"
            className="px-5 py-4 rounded-full bg-gray-100 shadow-inner focus:ring-2 focus:ring-[#d97925]"
          />
          <input
            type="date"
            className="px-5 py-4 rounded-full bg-gray-100 shadow-inner focus:ring-2 focus:ring-[#d97925]"
          />
          <input
            type="date"
            className="px-5 py-4 rounded-full bg-gray-100 shadow-inner focus:ring-2 focus:ring-[#d97925]"
          />
        </div>
        <div className="flex gap-6 mt-12">
          <button className="flex-1 py-3 rounded-full bg-gray-100 text-[#d97925] font-semibold shadow-[6px_6px_12px_#babecc,-6px_-6px_12px_#ffffff] hover:shadow-inner">
            Apply
          </button>
          <button className="flex-1 py-3 rounded-full bg-gray-100 text-gray-600 font-semibold shadow-[6px_6px_12px_#babecc,-6px_-6px_12px_#ffffff] hover:shadow-inner">
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
