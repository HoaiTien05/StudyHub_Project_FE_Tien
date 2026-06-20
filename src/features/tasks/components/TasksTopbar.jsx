import { Search } from "lucide-react";

export default function TasksTopbar() {
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md z-30 px-6 h-16 flex items-center justify-between border-b border-gray-200 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">Tasks &amp; Roadmap</h2>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-gray-50 rounded-full px-4 py-2 border border-gray-200 gap-2">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            className="bg-transparent border-none focus:outline-none text-sm w-44 text-gray-700"
          />
        </div>
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm border-2 border-blue-100">
          AJ
        </div>
      </div>
    </header>
  );
}
