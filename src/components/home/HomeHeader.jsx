import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

const HomeHeader = ({ isScrolled }) => (
  <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'shadow-md bg-white' : 'bg-white/80 backdrop-blur-md'} border-b border-slate-200 h-16`}>
    <nav className="flex justify-between items-center px-6 md:px-12 h-full max-w-[1280px] mx-auto">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <BookOpen size={16} className="text-white" />
          </div>
          <span className="font-bold text-xl text-blue-600">StudyHub</span>
        </div>

        <div className="hidden md:flex gap-6">
          <a href="#features" className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-1 text-sm">Features</a>
          <a href="#courses" className="text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">Courses</a>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <Link to="/login" className="text-slate-500 hover:text-blue-600 transition-colors font-medium text-sm">
          Login
        </Link>
        <Link
          to="/register"
          className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm"
        >
          Register
        </Link>
      </div>
    </nav>
  </header>
)

export default HomeHeader