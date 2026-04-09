import { useState } from "react";

// 🔥 LARGE DATASET (REALISTIC)
const allExams = [
  // WEEK 1
  { module: "Algorithms", date: "2026-10-26", time: "09:00", semester: "S1", type: "DS", session: "MAIN" },
  { module: "Algorithms", date: "2026-10-26", time: "14:00", semester: "S1", type: "Final", session: "RETAKE" },

  { module: "Databases", date: "2026-10-27", time: "10:00", semester: "S1", type: "Final", session: "MAIN" },
  { module: "Databases", date: "2026-10-27", time: "15:00", semester: "S1", type: "DS", session: "RETAKE" },

  { module: "Networks", date: "2026-10-28", time: "09:00", semester: "S1", type: "DS", session: "MAIN" },
  { module: "Networks", date: "2026-10-28", time: "13:00", semester: "S1", type: "Final", session: "RETAKE" },

  { module: "OS", date: "2026-10-29", time: "11:00", semester: "S1", type: "Final", session: "MAIN" },

  { module: "Math", date: "2026-10-30", time: "09:00", semester: "S1", type: "DS", session: "MAIN" },
  { module: "Math", date: "2026-10-30", time: "14:00", semester: "S1", type: "Final", session: "RETAKE" },

  // WEEK 2
  { module: "AI", date: "2026-11-02", time: "09:00", semester: "S2", type: "Final", session: "MAIN" },
  { module: "AI", date: "2026-11-02", time: "15:00", semester: "S2", type: "DS", session: "RETAKE" },

  { module: "Software Eng", date: "2026-11-03", time: "11:00", semester: "S2", type: "DS", session: "MAIN" },
  { module: "Software Eng", date: "2026-11-03", time: "16:00", semester: "S2", type: "Final", session: "RETAKE" },

  { module: "Security", date: "2026-11-04", time: "09:00", semester: "S2", type: "Final", session: "MAIN" },
  { module: "Security", date: "2026-11-04", time: "13:00", semester: "S2", type: "DS", session: "RETAKE" },

  { module: "Web Dev", date: "2026-11-05", time: "10:00", semester: "S2", type: "DS", session: "MAIN" },

  { module: "Cloud", date: "2026-11-06", time: "14:00", semester: "S2", type: "Final", session: "MAIN" },
];

// 📅 CALENDAR DAYS (2 weeks)
const days = [
  "2026-10-26","2026-10-27","2026-10-28","2026-10-29","2026-10-30","2026-10-31",
  "2026-11-02","2026-11-03","2026-11-04","2026-11-05","2026-11-06","2026-11-07"
];

export default function Exams() {
  const [semester, setSemester] = useState("ALL");
  const [type, setType] = useState("ALL");
  const [session, setSession] = useState("ALL");

  const filtered = allExams.filter((e) => {
    return (
      (semester === "ALL" || e.semester === semester) &&
      (type === "ALL" || e.type === type) &&
      (session === "ALL" || e.session === session)
    );
  });

  return (
    <div className="space-y-6 transition-colors duration-200">

      {/* 🔥 HEADER */}
      <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
        Exam Calendar
      </h1>

      {/* 🔥 FILTERS */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5 flex gap-4 overflow-x-auto">

        <select 
          onChange={(e) => setSemester(e.target.value)} 
          className="border dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 transition-all min-w-[150px]"
        >
          <option value="ALL">All Semesters</option>
          <option value="S1">Semester 1</option>
          <option value="S2">Semester 2</option>
        </select>

        <select 
          onChange={(e) => setType(e.target.value)} 
          className="border dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 transition-all min-w-[150px]"
        >
          <option value="ALL">All Types</option>
          <option value="DS">DS</option>
          <option value="Final">Final</option>
        </select>

        <select 
          onChange={(e) => setSession(e.target.value)} 
          className="border dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-2 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 transition-all min-w-[150px]"
        >
          <option value="ALL">All Sessions</option>
          <option value="MAIN">Main</option>
          <option value="RETAKE">Retake</option>
        </select>

      </div>

      {/* 🔥 CALENDAR GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

        {days.map((day, index) => {
          const dayExams = filtered.filter((e) => e.date === day);

          return (
            <div key={index} className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5 min-h-[140px] transition-all hover:shadow-md dark:hover:border-gray-700">

              {/* DATE */}
              <p className="text-xs font-bold text-gray-400 dark:text-gray-500 mb-3 uppercase tracking-wider">
                {day.split('-').slice(1).join('/')}
              </p>

              {/* EVENTS */}
              <div className="space-y-2">
                {dayExams.map((exam, i) => (
                  <div
                    key={i}
                    className={`p-2 rounded-lg text-[10px] sm:text-xs text-white shadow-sm transition-transform hover:scale-[1.02]
                      ${exam.session === "MAIN" ? "bg-primary dark:bg-blue-600" : "bg-gray-700 dark:bg-gray-800"}
                    `}
                  >
                    <p className="font-black text-secondary leading-tight mb-1">
                      {exam.module}
                    </p>

                    <div className="flex justify-between items-center opacity-90">
                      <p className="font-medium">{exam.time}</p>
                      <p className="bg-white/10 px-1 rounded">{exam.type}</p>
                    </div>

                    <p className="opacity-70 mt-1 italic">
                      {exam.session}
                    </p>
                  </div>
                ))}
                {dayExams.length === 0 && (
                  <p className="text-[10px] text-gray-300 dark:text-gray-700 font-medium italic mt-4 text-center">No Exams</p>
                )}
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}