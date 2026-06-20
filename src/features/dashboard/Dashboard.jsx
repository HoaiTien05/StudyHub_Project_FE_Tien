import { useEffect, useState } from 'react'
import DashboardTopbar from './components/DashboardTopbar.jsx'
import WelcomeCard from './components/WelcomeCard.jsx'
import DailyCompletionCard from './components/DailyCompletionCard.jsx'
import CourseCard from './components/CourseCard.jsx'
import UpcomingDeadlines from './components/UpcomingDeadlines.jsx'
import WeeklyActivity from './components/WeeklyActivity.jsx'
import DashboardFooter from './components/DashboardFooter.jsx'
import { getDashboard } from '../../services/api.js'

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getDashboard()
      .then((data) => {
        if (active) setDashboardData(data)
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <p className="text-gray-600">Loading dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <p className="text-red-500">Error: {error}</p>
      </div>
    )
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <p className="text-gray-600">No data available</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen font-sans bg-[#F8FAFC]">
      <DashboardTopbar />

      <main className="pt-16 p-6 flex-1 w-full max-w-screen-xl mx-auto space-y-6">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <WelcomeCard name={dashboardData.name} taskCount={dashboardData.taskCount} />
          <DailyCompletionCard
            percent={dashboardData.dailyCompletion.percent}
            reached={dashboardData.dailyCompletion.reached}
            total={dashboardData.dailyCompletion.total}
          />
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Current Courses</h2>
            </div>
            <a href="#" className="text-sm text-blue-600 hover:underline font-medium">
              View All
            </a>
          </div>
          <div className="flex gap-5 overflow-x-auto pb-2 no-scrollbar">
            {dashboardData.courses.map((course) => (
              <CourseCard key={course.title} {...course} />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <UpcomingDeadlines deadlines={dashboardData.deadlines ?? []} />
          <WeeklyActivity
            totalHours={dashboardData.weeklyActivity.totalHours}
            growthPercent={dashboardData.weeklyActivity.growthPercent}
          />
        </section>
      </main>

      <DashboardFooter />
    </div>
  )
}
