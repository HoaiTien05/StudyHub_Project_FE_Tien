export default function DailyCompletionCard({ percent = 75, reached = 3, total = 4 }) {
  // SVG circle math
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm flex flex-col items-center justify-center text-center">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
        Daily Completion
      </h3>

      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
          <circle
            cx="64" cy="64" r={radius}
            fill="transparent"
            stroke="#E8EEFF"
            strokeWidth="8"
          />
          <circle
            cx="64" cy="64" r={radius}
            fill="transparent"
            stroke="#2563EB"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-blue-600">{percent}%</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">Done</span>
        </div>
      </div>

      <p className="mt-6 text-sm text-gray-400">
        {reached} of {total} key milestones reached
      </p>
    </div>
  );
}
