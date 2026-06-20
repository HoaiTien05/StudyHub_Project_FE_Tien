import { GraduationCap, Kanban, CalendarRange, LineChart } from 'lucide-react'

const progressItems = [
  { subject: 'Advanced Calculus', progress: 85, color: 'bg-blue-600' },
  { subject: 'Modern Literature', progress: 42, color: 'bg-indigo-500' },
  { subject: 'Organic Chemistry', progress: 68, color: 'bg-blue-400' },
]

const featureCards = [
  {
    icon: GraduationCap,
    title: 'Course Management',
    desc: 'Centralize all your lecture notes, PDFs, and resources in organized modules.',
    span: 'md:col-span-2',
  },
  {
    icon: Kanban,
    title: 'Kanban Board',
    desc: 'Visualize your study tasks with intuitive drag-and-drop.',
    span: '',
  },
  {
    icon: CalendarRange,
    title: 'Academic Schedule',
    desc: 'Never miss a lecture or deadline again.',
    span: '',
  },
]

const FeaturesSection = () => (
  <section id="features" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">Why StudyHub</p>
        <h2 className="text-4xl font-bold mb-4 text-slate-900">Focus on What Matters</h2>
        <p className="text-slate-500 text-lg max-w-xl mx-auto">Systematic tools designed to reduce cognitive load and enhance productivity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {featureCards.map(({ icon: Icon, title, desc, span }) => (
          <div key={title} className={`${span} bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-50 transition-all group`}>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
              <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-slate-800">{title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}

        {/* Progress tracking — full width */}
        <div className="md:col-span-4 bg-white p-8 rounded-3xl border border-slate-200 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-50 transition-all">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="md:w-1/2">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
                <LineChart className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-800">Progress Tracking</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Detailed analytics on your learning patterns and performance over time.</p>
            </div>
            <div className="md:w-1/2 space-y-5 w-full">
              {progressItems.map((item) => (
                <div key={item.subject}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">{item.subject}</span>
                    <span className="font-bold text-slate-900">{item.progress}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-700`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default FeaturesSection