const links = ["About", "Privacy", "Terms", "Support"];

export default function DashboardFooter() {
  return (
    <footer className="w-full bg-gray-50 border-t border-gray-200 mt-8">
      <div className="flex flex-col md:flex-row justify-between items-center py-6 px-6 max-w-screen-xl mx-auto gap-4">
        <p className="text-xs text-gray-400">© 2024 StudyHub. All rights reserved.</p>
        <div className="flex gap-6">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs text-gray-400 hover:text-blue-600 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
