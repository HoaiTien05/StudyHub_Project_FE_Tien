import { MoreHorizontal } from "lucide-react";
import TaskCard from "./TaskCard";

const COLUMN_STYLES = {
  todo:  { bg: "bg-white/50",   border: "border-dashed border-gray-200", badge: "bg-gray-100 text-gray-500" },
  doing: { bg: "bg-blue-50/40", border: "border-blue-100",              badge: "bg-blue-600 text-white"    },
  done:  { bg: "bg-white/50",   border: "border-dashed border-gray-200", badge: "bg-gray-100 text-gray-500" },
};

export default function KanbanColumn({ id, title, tasks, onDragStart, onDrop, onDragOver, onEditTask, onDeleteTask }) {
  const style = COLUMN_STYLES[id] ?? COLUMN_STYLES.todo;
  const isDone = id === "done";

  return (
    <div className="flex flex-col gap-3">
      {/* Column header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-800">{title}</span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
            {tasks.length}
          </span>
        </div>
        <button className="text-gray-400 hover:text-blue-600 transition-colors p-1 rounded-lg hover:bg-gray-100">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, id)}
        className={`flex flex-col gap-3 p-2 rounded-2xl border min-h-[60vh] ${style.bg} ${style.border} transition-colors`}
      >
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDragStart={onDragStart}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            isDone={isDone}
          />
        ))}

        {tasks.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-xs text-gray-300 py-10">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}
