import { Link } from 'react-router-dom'
import { Sparkles, TrendingUp, CalendarDays } from 'lucide-react'

const stats = [
  { label: '92% Average Score', sublabel: 'across all courses', icon: TrendingUp, accent: true },
  { label: '3 Upcoming Deadlines', sublabel: 'this week', icon: CalendarDays, accent: false },
]

const HeroSection = () => (
  <section className="relative overflow-hidden pt-24 pb-32 md:pt-36 md:pb-48">
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-slate-50 to-white" />
    <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

    <div className="max-w-7xl mx-auto px-6 text-center">
      <div className="inline-flex items-center gap-2 bg-white px-5 py-2 rounded-full border border-slate-200 mb-8 shadow-sm">
        <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-600">New: Personal AI Tutor</span>
      </div>

      <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto mb-6 text-slate-900">
        Manage Your Learning{' '}
        <span className="text-blue-600">More Effectively</span>
      </h1>

      <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10">
        Track progress, manage tasks, and organize learning materials all in one place.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/register"
          className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl text-lg font-semibold transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-200"
        >
          Get Started
        </Link>
        <button className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-10 py-4 rounded-2xl text-lg font-semibold transition-all hover:-translate-y-0.5 shadow-sm">
          View Demo
        </button>
      </div>

      <div className="mt-20 max-w-5xl mx-auto">
        <div className="grid grid-cols-12 gap-4 p-4 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-200">
          <div className="col-span-12 md:col-span-8 rounded-2xl overflow-hidden bg-slate-100">
            <img
              src="https://picsum.photos/id/1015/800/400"
              alt="Dashboard Preview"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-12 md:col-span-4 flex flex-col gap-4">
            {stats.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className={`${
                    item.accent
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-800'
                  } rounded-2xl p-6 flex-1 flex flex-col justify-end min-w-0`}
                >
                  <Icon className={`w-9 h-9 mb-3 shrink-0 ${item.accent ? 'text-blue-200' : 'text-slate-400'}`} />
                  <p className="text-lg font-bold leading-snug">{item.label}</p>
                  <p className={`text-sm mt-1 ${item.accent ? 'text-blue-200' : 'text-slate-500'}`}>{item.sublabel}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default HeroSection