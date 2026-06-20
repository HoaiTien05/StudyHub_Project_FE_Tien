import { Outlet, NavLink } from 'react-router-dom'
import DashboardSidebar from '../features/dashboard/components/DashboardSidebar.jsx'
import { LayoutDashboard, BookOpen, CheckSquare, Calendar } from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: BookOpen, label: 'Courses', to: '/courses' },
  { icon: CheckSquare, label: 'Tasks', to: '/tasks' },
  { icon: Calendar, label: 'Calendar', to: '/calendar' },
]

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <DashboardSidebar />
      <div className="md:ml-64">
        <Outlet />
      </div>

      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex items-center justify-around z-50 md:hidden shadow-lg">
        {navItems.map(({ icon: Icon, label, to }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[10px] font-medium uppercase transition-colors ${
                isActive ? 'text-blue-600' : 'text-gray-400 hover:text-blue-600'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
