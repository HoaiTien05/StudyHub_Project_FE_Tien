export default function WelcomeCard({ name = "Alex", taskCount = 5 }) {
  return (
    <div className="lg:col-span-2 bg-blue-600 text-white p-8 rounded-2xl flex flex-col justify-between relative overflow-hidden shadow-md">
      {/* Decorative circles */}
      <div className="absolute right-0 bottom-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mb-20 pointer-events-none" />
      <div className="absolute right-10 top-0 w-32 h-32 bg-white/5 rounded-full -mt-10 pointer-events-none" />

      <div className="relative z-10">
        <h2 className="text-3xl font-bold mb-2">Hello {name},</h2>
        <p className="text-blue-100 text-base">
          You have <span className="font-semibold text-white">{taskCount} tasks</span> scheduled for today. You're doing great!
        </p>
        <button className="mt-8 bg-white text-blue-600 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors duration-200">
          View My Schedule
        </button>
      </div>
    </div>
  );
}
