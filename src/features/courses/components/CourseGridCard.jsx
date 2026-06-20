export default function CourseGridCard({
  category,
  title,
  description,
  progress,
  imageUrl,
  onStart,
  isLoading,
  isEnrolled,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col group transition-all duration-200 hover:border-blue-400 hover:shadow-md">
      {/* Thumbnail */}
      <div className="relative h-40 overflow-hidden bg-gray-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">📚</div>
        )}
        {/* Category badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-blue-600 border border-blue-100">
          {category}
        </div>
        {/* Enrolled badge */}
        {isEnrolled && (
          <div className="absolute top-3 right-3 bg-green-500/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white">
            Enrolled
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-base font-semibold text-gray-800 mb-1 line-clamp-1">{title}</h3>
        <p className="text-xs text-gray-400 mb-4 line-clamp-2 leading-relaxed">{description}</p>

        <div className="mt-auto space-y-3">
          {/* Progress bar */}
          {progress > 0 && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-400">Progress</span>
                <span className="text-xs font-bold text-blue-600">{progress}%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* CTA */}
          <button
            onClick={onStart}
            disabled={isLoading || isEnrolled}
            className={`w-full py-2.5 rounded-xl text-white text-xs font-semibold active:scale-[0.98] transition-all ${
              isEnrolled
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            } ${isLoading ? 'opacity-50' : ''}`}
          >
            {isLoading ? 'Starting...' : isEnrolled ? 'Already Enrolled' : 'Start Learning'}
          </button>
        </div>
      </div>
    </div>
  );
}
