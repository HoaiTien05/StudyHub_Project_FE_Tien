const TABS = ["All Courses", "My Courses", "In Progress", "Completed"];

export default function CoursesTabs({ activeTab, onTabChange }) {
  return (
    <div className="border-b border-gray-200 mb-6 flex gap-8 overflow-x-auto whitespace-nowrap">
      {TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`pb-4 text-sm font-semibold relative transition-colors ${
            activeTab === tab
              ? "text-blue-600"
              : "text-gray-400 hover:text-gray-700"
          }`}
        >
          {tab}
          {activeTab === tab && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
