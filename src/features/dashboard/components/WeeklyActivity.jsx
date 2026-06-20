import { useState } from "react";
import { TrendingUp } from "lucide-react";

const weekData = [
  { day: "Mon", study: 2.5, tasks: 3 },
  { day: "Tue", study: 4.2, tasks: 5 },
  { day: "Wed", study: 6.8, tasks: 7 },
  { day: "Thu", study: 5.1, tasks: 4 },
  { day: "Fri", study: 3.4, tasks: 6 },
  { day: "Sat", study: 1.0, tasks: 1 },
  { day: "Sun", study: 0.5, tasks: 0 },
];

const MAX = 7;

export default function WeeklyActivity({ totalHours = 23.5, growthPercent = 12 }) {
  const [activeTab, setActiveTab] = useState("study");

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-gray-800">Weekly Activity</h2>
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {["study", "tasks"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition-all ${
                activeTab === tab
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab === "study" ? "Study" : "Tasks"}
            </button>
          ))}
        </div>
      </div>

      {/* Bar chart */}
      <div className="flex-1 flex items-end justify-between gap-2 pt-4 min-h-[120px]">
        {weekData.map(({ day, study, tasks }) => {
          const val = activeTab === "study" ? study : tasks;
          const heightPct = Math.round((val / MAX) * 100);
          const isHighest = val === Math.max(...weekData.map((d) => activeTab === "study" ? d.study : d.tasks));

          return (
            <div key={day} className="flex flex-col items-center gap-2 flex-1 group">
              <div
                className={`w-full rounded-t-lg transition-all duration-500 ${
                  isHighest ? "bg-blue-600" : "bg-blue-200"
                }`}
                style={{ height: `${Math.max(heightPct, 4)}%`, minHeight: "4px" }}
                title={`${val}${activeTab === "study" ? "h" : " tasks"}`}
              />
              <span className="text-[10px] text-gray-400 font-medium">{day}</span>
            </div>
          );
        })}
      </div>

      {/* Footer stats */}
      <div className="mt-5 flex items-center justify-between pt-5 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-400 mb-1">Total Study Time</p>
          <p className="text-xl font-bold text-blue-600">{totalHours} Hours</p>
        </div>
        <div className="flex items-center gap-1 text-green-500 text-xs font-semibold">
          <TrendingUp size={14} />
          <span>{growthPercent}% from last week</span>
        </div>
      </div>
    </div>
  );
}
