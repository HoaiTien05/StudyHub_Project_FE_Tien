import { ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getCourses } from '../../services/api.js'
import { useNavigate } from 'react-router-dom'

const CoursesSection = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    let active = true

    getCourses()
      .then((data) => {
        if (active) setCourses(data.slice(0, 3))
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [])

  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-3">Curriculum</p>
            <h2 className="text-4xl font-bold text-slate-900">Recommended Courses</h2>
            <p className="text-slate-500 mt-2">Top-rated curriculum to supplement your studies</p>
          </div>
          <button
            onClick={() => navigate('/courses')}
            className="hidden md:flex items-center gap-2 text-blue-600 font-semibold shrink-0 hover:gap-3 transition-all text-sm"
          >
            View All Courses <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-400">Loading courses...</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">{error}</div>
        ) : courses.length === 0 ? (
          <div className="text-center py-20 text-slate-400">No courses available right now.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-xl hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="h-52 overflow-hidden relative bg-slate-100">
                  <img
                    src={course.img}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-slate-700 shadow-sm">
                    {course.category}
                  </div>
                </div>
                <div className="p-7">
                  <h4 className="font-bold text-lg mb-2 text-slate-900">{course.title}</h4>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-6 leading-relaxed">{course.description}</p>
                  <button
                    onClick={() => navigate('/courses')}
                    className="w-full py-3 border-2 border-blue-600 text-blue-600 rounded-2xl text-sm font-semibold hover:bg-blue-600 hover:text-white transition-all duration-200"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mobile view all button */}
        <div className="mt-10 text-center md:hidden">
          <button
            onClick={() => navigate('/courses')}
            className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm"
          >
            View All Courses <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default CoursesSection