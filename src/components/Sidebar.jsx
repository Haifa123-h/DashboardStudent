import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const linkClass = (path) =>
    `block px-4 py-2 rounded-lg transition-colors ${
      location.pathname === path
        ? "bg-secondary text-black font-semibold"
        : "text-white hover:bg-blue-700 dark:hover:bg-blue-900"
    }`;

  return (
    <div className="w-64 bg-primary dark:bg-black text-white p-4 space-y-6 transition-colors duration-200 border-r border-transparent dark:border-white/5">

      <div>
        <h1 className="text-lg font-bold text-secondary">HORIZON</h1>
        <p className="text-xs">Student Portal</p>
      </div>

      <nav className="space-y-2">
        <Link to="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
        <Link to="/grades" className={linkClass("/grades")}>Grades</Link>
        <Link to="/exams" className={linkClass("/exams")}>Exam Timetables</Link>
        <Link to="/requests" className={linkClass("/requests")}>Requests</Link>
      </nav>

    </div>
  );
}