import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, BookOpen, CheckSquare, Calendar, Settings, HelpCircle, LogOut } from 'lucide-react'
// import { logout } from '../Dashboard/services/api.js'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: BookOpen, label: 'Courses', to: '/courses' },
  { icon: CheckSquare, label: 'Tasks', to: '/tasks' },
  { icon: Calendar, label: 'Calendar', to: '/calendar' },
]

const bottomItems = [
  { icon: Settings, label: 'Settings', to: '#' },
  { icon: HelpCircle, label: 'Help', to: '#' },
  { icon: LogOut, label: 'Log out', to: '/login' },
]

export default function DashboardSidebar() {
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      await logout()
    } catch {
      // Session đã hết hạn hoặc lỗi server — vẫn chuyển trang
    } finally {
      navigate('/login')
    }
  }

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex-col py-6 z-40">
      <div className="px-6 mb-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white">
          <BookOpen size={20} />
        </div>
        <div>
          <h1 className="text-lg font-bold text-blue-600 leading-tight">StudyHub</h1>
          <p className="text-xs text-gray-400">Personal Learning</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600 rounded-l-none'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 px-3">
        {bottomItems.map(({ icon: Icon, label, to }) => (
          <a
            key={label}
            href={to}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-all duration-150"
          >
            <Icon size={18} />
            {label}
          </a>
        ))}

        {/* <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-150"
        >
          <LogOut size={18} />
          Log out
        </button> */}
      </div>
    </aside>
  )
}