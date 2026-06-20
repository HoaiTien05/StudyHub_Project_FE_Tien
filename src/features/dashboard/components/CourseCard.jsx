const categoryColors = {
  Mathematics: "bg-blue-50 text-blue-600",
  Science:     "bg-green-50 text-green-600",
  Technology:  "bg-purple-50 text-purple-600",
};

export default function CourseCard({ category, title, current, total, imageUrl }) {
  const progress = Math.round((current / total) * 100);
  const badgeClass = categoryColors[category] ?? "bg-gray-100 text-gray-600";

  return (
    <div className="min-w-[280px] flex-1 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:border-blue-400 hover:shadow-md transition-all duration-200 cursor-pointer group">
      {/* Thumbnail */}
      <div className="w-full h-32 rounded-xl mb-4 bg-gray-100 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-4xl">
            📚
          </div>
        )}
      </div>

      {/* Category badge */}
      <span className={`inline-block px-2 py-1 text-[10px] font-bold uppercase rounded mb-2 ${badgeClass}`}>
        {category}
      </span>

      {/* Title */}
      <h3 className="text-base font-semibold text-gray-800 mb-4">{title}</h3>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Progress</span>
          <span className="font-semibold text-gray-800">{current}/{total} Lessons</span>
        </div>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-blue-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
