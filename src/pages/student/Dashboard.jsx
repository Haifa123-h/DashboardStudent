import { useState } from "react";

// 🔥 MOCK DATA
const user = {
  name: "Alisha Singh",
  email: "alisha@horizon.edu",
  class: "L2 Computer Science",
  semester: "Semester 1",
};

const exams = [
  { module: "CS302 Midterm", date: "Oct 30, 10 AM", room: "Science 110" },
  { module: "MATH101 Midterm", date: "Nov 3, 1 PM", room: "Smith 401" },
  { module: "HIST110 Final", date: "Date Pending" },
];

const grades = [
  { subject: "MATH101", type: "Midterm", date: "Oct 20", grade: 12 },
  { subject: "CS302", type: "Midterm", date: "Oct 15", grade: 15 },
  { subject: "ENG201", type: "Midterm", date: "Oct 10", grade: 11 },
];

const notifications = [
  "Room assignment for MATH101 finalized",
  "CS302 study group formed",
  "Mock Exam for ENG201 available",
  "New grades published for AI module",
  "Retake schedule released",
];

const requests = [
  { name: "Reschedule MATH101", status: "Pending", date: "Nov 1" },
  { name: "BIO302 Conflict", status: "Submitted", date: "Oct 28" },
  { name: "ENG201 Clarification", status: "Received", date: "Oct 25" },
];

export default function Dashboard() {
  const [showAllNotif, setShowAllNotif] = useState(false);

  return (
    <div className="space-y-6 transition-colors duration-200">

      {/* 🔥 ALERTS */}
      <div className="space-y-3">
        <div className="bg-blue-100 dark:bg-blue-900/30 border-l-4 border-primary p-3 rounded text-blue-900 dark:text-blue-100 shadow-sm">
          CRITICAL: Check seat assignment for MATH101
        </div>

        <div className="bg-yellow-100 dark:bg-yellow-900/30 border-l-4 border-secondary p-3 rounded text-yellow-900 dark:text-yellow-100 shadow-sm">
          WARNING: Exam conflict detected
        </div>
      </div>

      {/* 🔥 MAIN GRID */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-2 space-y-6">

          {/* 📅 UPCOMING EXAMS */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5">
            <h2 className="font-bold mb-3 text-gray-900 dark:text-gray-100">Upcoming Exams</h2>

            {exams.map((e, i) => (
              <div key={i} className="border-b dark:border-gray-800 py-2 last:border-0 hover:bg-slate-50 dark:hover:bg-gray-800/50 rounded-lg px-2 -mx-2 transition-colors">
                <p className="font-semibold text-gray-800 dark:text-gray-200">{e.module}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {e.date} {e.room && `• ${e.room}`}
                </p>
              </div>
            ))}
          </div>

          {/* 📊 RECENT GRADES */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5">
            <h2 className="font-bold mb-3 text-gray-900 dark:text-gray-100">Recent Grades</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                  <tr>
                    <th className="p-2 text-left">Subject</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th className="text-right">Grade</th>
                  </tr>
                </thead>

                <tbody className="text-gray-600 dark:text-gray-400">
                  {grades.map((g, i) => (
                    <tr key={i} className="border-t dark:border-gray-800 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="p-2 font-medium">{g.subject}</td>
                      <td className="text-center">{g.type}</td>
                      <td className="text-center">{g.date}</td>
                      <td className="font-bold text-right text-gray-900 dark:text-gray-100">{g.grade}/20</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 📩 REQUESTS TRACKER */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5">
            <h2 className="font-bold mb-3 text-gray-900 dark:text-gray-100">Requests Tracker</h2>

            <div className="space-y-1">
              {requests.map((r, i) => (
                <div key={i} className="flex justify-between border-b dark:border-gray-800 py-2 last:border-0 hover:bg-slate-50 dark:hover:bg-gray-800/50 rounded-lg px-2 -mx-2 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{r.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{r.date}</p>
                  </div>

                  <span
                    className={`text-xs px-2 py-1 rounded self-center font-bold
                      ${
                        r.status === "Pending"
                          ? "bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                          : r.status === "Submitted"
                          ? "bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-blue-200 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                      }`}
                  >
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-6">

          {/* 👤 USER INFO */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5">
            <h2 className="font-bold mb-3 text-gray-900 dark:text-gray-100">User Info</h2>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">👤</span>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Name</p>
                  <p className="text-sm font-semibold dark:text-gray-200">{user.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">✉️</span>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Email</p>
                  <p className="text-sm font-semibold dark:text-gray-200">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">🏆</span>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Class</p>
                  <p className="text-sm font-semibold dark:text-gray-200">{user.class}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">📅</span>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Semester</p>
                  <p className="text-sm font-semibold dark:text-gray-200">{user.semester}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 🔔 NOTIFICATIONS */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5">
            <h2 className="font-bold mb-3 text-gray-900 dark:text-gray-100">Notifications</h2>

            <div className="space-y-4">
              {notifications.slice(0, 3).map((n, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-blue-500 dark:text-blue-400 shrink-0">•</span>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {n}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAllNotif(true)}
              className="w-full text-center py-2 mt-4 text-primary dark:text-blue-400 text-sm font-bold border border-primary/20 dark:border-blue-400/20 rounded-lg hover:bg-primary/5 dark:hover:bg-blue-400/5 transition-all"
            >
              View all notifications 
            </button>
          </div>

        </div>
      </div>

      {/* 🔥 NOTIFICATION MODAL */}
      {showAllNotif && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">

          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl w-full max-w-md shadow-2xl transition-all scale-100 border border-transparent dark:border-gray-800">

            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-xl text-gray-900 dark:text-gray-100">All Notifications</h2>
              <button 
                onClick={() => setShowAllNotif(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-700">
              {notifications.map((n, i) => (
                <div key={i} className="p-3 bg-slate-50 dark:bg-gray-800/50 rounded-lg border border-slate-100 dark:border-gray-800">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    {n}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAllNotif(false)}
              className="mt-8 bg-primary hover:bg-primary/90 text-white px-4 py-3 rounded-xl w-full font-bold transition-all shadow-lg shadow-primary/20"
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}