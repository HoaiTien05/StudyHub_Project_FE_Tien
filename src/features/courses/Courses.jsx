import { useState, useEffect } from 'react'
import CoursesTopbar from './components/CoursesTopbar.jsx'
import CoursesTabs from './components/CoursesTabs.jsx'
import CourseGridCard from './components/CourseGridCard.jsx'
import LearningMaterials from './components/LearningMaterials.jsx'
import DashboardFooter from '../dashboard/components/DashboardFooter.jsx'
import { getUserCourses, getCourses, startLearning } from '../../services/api.js'

const TAB_FILTER = {
  'All Courses': () => true,
  'My Courses': (c) => c.userCourse !== undefined,
  'In Progress': (c) => c.userCourse?.status === 'in-progress',
  Completed: (c) => c.userCourse?.status === 'completed',
}

export default function Courses() {
  const [activeTab, setActiveTab] = useState('All Courses')
  const [searchQuery, setSearchQuery] = useState('')
  const [allCourses, setAllCourses] = useState([])
  const [userCourses, setUserCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [startingCourse, setStartingCourse] = useState(null)

  useEffect(() => {
    let active = true

    Promise.all([getCourses(searchQuery), getUserCourses()])
      .then(([courses, myCs]) => {
        if (active) {
          const userCourseTitles = new Set(myCs.map((c) => c.title))
          const coursesWithUserData = courses.map((c) => ({
            ...c,
            userCourse: myCs.find((uc) => uc.title === c.title),
            isEnrolled: userCourseTitles.has(c.title),
          }))
          setAllCourses(coursesWithUserData)
          setUserCourses(myCs)
        }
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
  }, [searchQuery])

  const handleStartLearning = async (courseId) => {
    setStartingCourse(courseId)
    try {
      await startLearning(courseId)
      alert('Learning started!')
      // Refresh courses
      const [courses, myCs] = await Promise.all([getCourses(searchQuery), getUserCourses()])
      const userCourseTitles = new Set(myCs.map((c) => c.title))
      const coursesWithUserData = courses.map((c) => ({
        ...c,
        userCourse: myCs.find((uc) => uc.title === c.title),
        isEnrolled: userCourseTitles.has(c.title),
      }))
      setAllCourses(coursesWithUserData)
      setUserCourses(myCs)
    } catch (err) {
      console.error('Failed to start learning:', err)
      alert('Failed to start learning: ' + err.message)
    } finally {
      setStartingCourse(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading courses...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-500">Error: {error}</p>
      </div>
    )
  }

  const filteredCourses = allCourses.filter(TAB_FILTER[activeTab])

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <CoursesTopbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="pt-16 p-6 max-w-screen-xl w-full mx-auto flex-1">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Explore Courses</h2>
          <p className="text-gray-400 text-base">
            {userCourses.length} course{userCourses.length !== 1 ? 's' : ''} in progress
          </p>
        </div>

        <CoursesTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredCourses.map((course) => (
              <CourseGridCard
                key={course.id}
                {...course}
                progress={course.userCourse?.progress || 0}
                onStart={() => handleStartLearning(course.id, course.title)}
                isLoading={startingCourse === course.id}
                isEnrolled={course.isEnrolled}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-300">
            <span className="text-6xl mb-4">🎓</span>
            <p className="text-base font-medium text-gray-400">No courses found.</p>
          </div>
        )}

        <LearningMaterials />
      </main>

      <DashboardFooter />
    </div>
  )
}
