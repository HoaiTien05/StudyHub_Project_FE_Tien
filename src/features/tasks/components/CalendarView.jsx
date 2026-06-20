import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const EVENT_STYLES = {
  todo: "bg-gray-100 text-gray-600",
  doing: "bg-blue-100 text-blue-700",
  done: "bg-emerald-100 text-emerald-700",
  urgent: "bg-red-100 text-red-600",
};

function getMonthMeta(date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();

  return {
    year,
    month,
    name: firstDay.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    days,
    startDay: firstDay.getDay(),
  };
}

export default function CalendarView({ events = [] }) {
  const [visibleDate, setVisibleDate] = useState(() => new Date());
  const today = new Date();
  const month = getMonthMeta(visibleDate);

  const eventsByDay = useMemo(() => {
    return events.reduce((acc, event) => {
      if (!event.dueDate) return acc;

      const dueDate = new Date(`${event.dueDate}T00:00:00`);
      if (dueDate.getFullYear() !== month.year || dueDate.getMonth() !== month.month) {
        return acc;
      }

      const day = dueDate.getDate();
      const color = event.urgent ? EVENT_STYLES.urgent : EVENT_STYLES[event.status] ?? EVENT_STYLES.todo;
      acc[day] = [...(acc[day] ?? []), { label: event.title, color }];
      return acc;
    }, {});
  }, [events, month.month, month.year]);

  const cells = [
    ...Array(month.startDay).fill(null),
    ...Array.from({ length: month.days }, (_, i) => i + 1),
  ];
  while (cells.length < 42) cells.push(null);

  const goToPreviousMonth = () => {
    setVisibleDate((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setVisibleDate((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setVisibleDate(new Date());
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h3 className="font-semibold text-gray-800">{month.name}</h3>
        <div className="flex gap-1">
          <button onClick={goToPreviousMonth} className="p-2 hover:bg-gray-200 rounded-lg transition-colors" aria-label="Previous month">
            <ChevronLeft size={18} className="text-gray-500" />
          </button>
          <button onClick={goToToday} className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-200 rounded-lg transition-colors font-medium">
            Today
          </button>
          <button onClick={goToNextMonth} className="p-2 hover:bg-gray-200 rounded-lg transition-colors" aria-label="Next month">
            <ChevronRight size={18} className="text-gray-500" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b border-gray-200">
        {DAYS_OF_WEEK.map((d) => (
          <div key={d} className="p-3 text-center text-[10px] font-bold uppercase tracking-wider text-gray-400 border-r last:border-r-0 border-gray-100">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7" style={{ gridTemplateRows: "repeat(6, minmax(90px, 1fr))" }}>
        {cells.map((day, i) => {
          const isToday = day === today.getDate() && month.month === today.getMonth() && month.year === today.getFullYear();
          const dayEvents = day ? eventsByDay[day] ?? [] : [];

          return (
            <div
              key={i}
              className={`p-2 border-r border-b border-gray-100 last:border-r-0 hover:bg-blue-50/30 transition-colors cursor-pointer relative ${
                !day ? "bg-gray-50" : ""
              }`}
            >
              {day && (
                <>
                  <span className={`inline-flex items-center justify-center w-7 h-7 text-xs font-semibold rounded-full ${
                    isToday ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                  }`}>
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 3).map((ev, j) => (
                      <div key={j} className={`text-[10px] font-semibold px-1.5 py-0.5 rounded truncate ${ev.color}`}>
                        {ev.label}
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
