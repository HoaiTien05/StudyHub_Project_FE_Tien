import { LayoutDashboard, Calendar } from "lucide-react";

const VIEWS = [
  { key: "kanban",   label: "Kanban Board", Icon: LayoutDashboard },
  { key: "calendar", label: "Calendar",     Icon: Calendar },
];

export default function ViewToggle({ activeView, onViewChange }) {
  return (
    <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl w-fit border border-gray-200">
      {VIEWS.map(({ key, label, Icon }) => (
        <button
          key={key}
          onClick={() => onViewChange(key)}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
            activeView === key
              ? "bg-blue-600 text-white shadow-sm"
              : "text-gray-500 hover:bg-gray-200"
          }`}
        >
          <Icon size={16} />
          {label}
        </button>
      ))}
    </div>
  );
}
