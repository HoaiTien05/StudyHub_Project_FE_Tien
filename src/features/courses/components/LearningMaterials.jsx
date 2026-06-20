import { FileText, Video, Download, Play, Lightbulb } from "lucide-react";

const materials = [
  {
    icon: FileText,
    title: "Lecture Notes: Neural Networks",
    meta: "Updated 2 hours ago • PDF • 4.2 MB",
    action: <Download size={18} className="text-gray-400" />,
  },
  {
    icon: Video,
    title: "Eco-Design Case Study (Recording)",
    meta: "Recorded yesterday • Video • 45:10",
    action: <Play size={18} className="text-gray-400" />,
  },
];

export default function LearningMaterials() {
  return (
    <section className="mt-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-5">Learning Materials</h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Material list */}
        <div className="lg:col-span-2 space-y-3">
          {materials.map(({ icon: Icon, title, meta, action }) => (
            <div
              key={title}
              className="bg-gray-50 p-4 rounded-2xl flex items-center gap-4 border border-gray-200 hover:border-blue-400 transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                <Icon size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-800 truncate">{title}</h4>
                <p className="text-xs text-gray-400 mt-0.5">{meta}</p>
              </div>
              <button className="p-2 hover:bg-gray-200 rounded-full transition-colors shrink-0">
                {action}
              </button>
            </div>
          ))}
        </div>

        {/* Upcoming Exam card */}
        <div className="bg-blue-600 text-white p-6 rounded-2xl flex flex-col justify-between shadow-md">
          <div>
            <Lightbulb size={28} className="mb-4 text-blue-200" />
            <h4 className="text-lg font-bold mb-2">Upcoming Exam</h4>
            <p className="text-sm text-blue-100 leading-relaxed mb-6">
              Your mid-term for Cognitive Foundations is in 3 days. Focus on Chapter 4–7.
            </p>
          </div>
          <button className="bg-white text-blue-600 py-3 rounded-xl text-sm font-bold hover:bg-blue-50 active:scale-[0.98] transition-all">
            Review Study Guide
          </button>
        </div>
      </div>
    </section>
  );
}
