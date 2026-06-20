import { Calendar, Paperclip, Clock, CheckCircle, GripVertical, Pencil, Trash2 } from "lucide-react";

const TAG_STYLES = {
  RESEARCH: "bg-blue-50 text-blue-600",
  URGENT:   "bg-red-50 text-red-500",
  CODING:   "bg-purple-50 text-purple-600",
  WRITING:  "bg-gray-100 text-gray-500",
};

export default function TaskCard({ task, onDragStart, onEdit, onDelete, isDone }) {
  const tagStyle = TAG_STYLES[task.tag] ?? "bg-gray-100 text-gray-500";
  const canManage = !isDone;

  return (
    <div
      draggable={canManage}
      onDragStart={(e) => onDragStart(e, task.id)}
      className={`bg-white p-4 rounded-xl border border-gray-200 shadow-sm cursor-grab active:cursor-grabbing transition-all duration-150 hover:shadow-md group
        ${isDone ? "opacity-60 grayscale-[0.2]" : ""}
        ${task.active ? "border-l-4 border-l-blue-600" : ""}
      `}
    >
      {/* Tag row */}
      <div className="flex justify-between items-start mb-3">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${tagStyle}`}>
          {task.tag}
        </span>
        {isDone ? (
          <CheckCircle size={16} className="text-blue-600 fill-blue-600" />
        ) : (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(task);
              }}
              onMouseDown={(e) => e.stopPropagation()}
              className="rounded-lg p-1.5 text-gray-300 transition-colors hover:bg-blue-50 hover:text-blue-600"
              aria-label={`Edit ${task.title}`}
            >
              <Pencil size={14} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task);
              }}
              onMouseDown={(e) => e.stopPropagation()}
              className="rounded-lg p-1.5 text-gray-300 transition-colors hover:bg-red-50 hover:text-red-500"
              aria-label={`Delete ${task.title}`}
            >
              <Trash2 size={14} />
            </button>
            <GripVertical size={16} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
          </div>
        )}
      </div>

      {/* Title */}
      <h4 className={`text-sm font-semibold text-gray-800 mb-1 ${isDone ? "line-through text-gray-400" : ""}`}>
        {task.title}
      </h4>

      {/* Progress bar (if exists) */}
      {task.progress != null && (
        <div className="mb-3">
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${task.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Description */}
      {task.description && (
        <p className="text-xs text-gray-400 mb-4 leading-relaxed">{task.description}</p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-1">
        {/* Left meta */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          {task.attachments != null && (
            <>
              <Paperclip size={13} className="text-blue-500" />
              <span>{task.attachments}</span>
            </>
          )}
          {task.progress != null && (
            <span>{task.progress}% Complete</span>
          )}
        </div>

        {/* Right meta - due date */}
        {task.due && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${
            task.dueUrgent ? "text-red-500" : "text-gray-400"
          }`}>
            {task.dueUrgent ? <Clock size={13} /> : <Calendar size={13} />}
            {task.due}
          </div>
        )}
      </div>
    </div>
  );
}
