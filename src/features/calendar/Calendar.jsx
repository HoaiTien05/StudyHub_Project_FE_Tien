import { useEffect, useState } from 'react'
import DashboardTopbar from '../dashboard/components/DashboardTopbar.jsx'
import DashboardFooter from '../dashboard/components/DashboardFooter.jsx'
import CalendarView from '../tasks/components/CalendarView.jsx'
import { getTasks } from '../../services/api.js'

function flattenTasks(columns) {
  return Object.values(columns).flat()
}

export default function CalendarPage() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getTasks()
      .then((tasks) => {
        if (active) setEvents(flattenTasks(tasks).filter((task) => task.dueDate))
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

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <DashboardTopbar />

      <main className="pt-16 p-6 max-w-screen-xl w-full mx-auto flex-1">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Calendar</h2>
          <p className="text-gray-500">Track deadlines, study sessions, and upcoming events in one place.</p>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center text-gray-500">
            Loading calendar...
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl border border-red-100 p-8 text-center text-red-500">
            Error: {error}
          </div>
        ) : (
          <CalendarView events={events} />
        )}
      </main>

      <DashboardFooter />
    </div>
  )
}
