import { AlertCircle, FileText, Code2, MoreVertical } from "lucide-react";

const TAG_ICONS = {
  URGENT: AlertCircle,
  CODING: Code2,
  RESEARCH: FileText,
  WRITING: FileText,
};

function getDeadlineStyle(deadline) {
  if (deadline.urgent || deadline.tag === "URGENT") {
    return {
      iconBg: "bg-red-50",
      iconColor: "text-red-500",
      dueColor: "text-red-500",
      priority: "High Priority",
      priorityStyle: "bg-red-50 text-red-500",
      hoverBorder: "hover:border-red-200",
    };
  }

  if (deadline.status === "doing") {
    return {
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      dueColor: "text-blue-600",
      priority: "In Progress",
      priorityStyle: "bg-blue-50 text-blue-600",
      hoverBorder: "hover:border-blue-200",
    };
  }

  return {
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
    dueColor: "text-gray-400",
    priority: "Pending",
    priorityStyle: "bg-gray-100 text-gray-500",
    hoverBorder: "hover:border-gray-200",
  };
}

export default function UpcomingDeadlines({ deadlines = [] }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-gray-800">Upcoming Deadlines</h2>
        <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
          <MoreVertical size={16} className="text-gray-400" />
        </button>
      </div>

      <div className="space-y-3">
        {deadlines.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 px-4 py-8 text-center">
            <p className="text-sm font-medium text-gray-500">No upcoming deadlines</p>
            <p className="mt-1 text-xs text-gray-400">Tasks with due dates will appear here.</p>
          </div>
        ) : (
          deadlines.map((deadline) => {
            const Icon = TAG_ICONS[deadline.tag] ?? FileText;
            const { iconBg, iconColor, dueColor, priority, priorityStyle, hoverBorder } = getDeadlineStyle(deadline);

            return (
              <div
                key={deadline.id}
                className={`flex items-center justify-between gap-4 p-4 bg-gray-50 rounded-xl border border-transparent ${hoverBorder} transition-all cursor-pointer`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className={`w-10 h-10 rounded-xl ${iconBg} flex shrink-0 items-center justify-center`}>
                    <Icon size={18} className={iconColor} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-800">{deadline.title}</p>
                    <p className={`text-xs font-medium ${dueColor}`}>{deadline.dueLabel}</p>
                  </div>
                </div>
                <span className={`shrink-0 px-3 py-1 text-[10px] font-bold uppercase rounded-full ${priorityStyle}`}>
                  {priority}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
