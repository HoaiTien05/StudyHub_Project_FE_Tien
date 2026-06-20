import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import HomeHeader from '../components/home/HomeHeader.jsx'
import HeroSection from '../components/home/HeroSection.jsx'
import FeaturesSection from '../components/home/FeaturesSection.jsx'
import CoursesSection from '../components/home/CoursesSection.jsx'

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-white text-slate-900 overflow-x-hidden">
      <HomeHeader isScrolled={isScrolled} />

      <main className="pt-16">
        <HeroSection />
        <FeaturesSection />
        <CoursesSection />

        {/* CTA Section */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-6">
            <div className="relative bg-blue-600 rounded-3xl p-14 md:p-20 text-center text-white overflow-hidden">
              {/* decorative blobs */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-600/40 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

              <div className="relative z-10">
                <p className="text-blue-200 font-semibold text-sm uppercase tracking-widest mb-4">Get Started Today</p>
                <h2 className="text-3xl md:text-5xl font-bold mb-5 leading-tight">
                  Ready to elevate<br />your learning?
                </h2>
                <p className="text-blue-100 text-lg mb-10 max-w-md mx-auto">
                  Join thousands of students already using StudyHub to study smarter.
                </p>
                <Link
                  to="/register"
                  className="inline-block bg-white text-blue-600 px-12 py-4 rounded-2xl text-base font-bold hover:bg-blue-50 transition-all shadow-lg shadow-blue-900/20 hover:-translate-y-0.5"
                >
                  Start Your Free Trial
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="font-bold text-xl text-blue-600 mb-1">StudyHub</div>
            <p className="text-sm text-slate-400">© 2026 StudyHub. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            {['About', 'Privacy', 'Terms', 'Support'].map((item) => (
              <a key={item} href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors font-medium">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home