import { useState } from "react";

const allGrades = [
  // Semester 1
  { module: "Algorithms", semester: "S1", type: "DS", session: "MAIN", grade: 12, credits: 5 },
  { module: "Algorithms", semester: "S1", type: "Final", session: "MAIN", grade: 9, credits: 5 },
  { module: "Databases", semester: "S1", type: "DS", session: "MAIN", grade: 14, credits: 5 },
  { module: "Databases", semester: "S1", type: "Final", session: "MAIN", grade: 13, credits: 5 },
  { module: "Networks", semester: "S1", type: "DS", session: "RETAKE", grade: 11, credits: 5 },
  { module: "Operating Systems", semester: "S1", type: "Final", session: "MAIN", grade: 10, credits: 5 },

  // Semester 2
  { module: "AI", semester: "S2", type: "DS", session: "MAIN", grade: 15, credits: 5 },
  { module: "AI", semester: "S2", type: "Final", session: "MAIN", grade: 14, credits: 5 },
  { module: "Software Engineering", semester: "S2", type: "DS", session: "MAIN", grade: 13, credits: 5 },
  { module: "Software Engineering", semester: "S2", type: "Final", session: "RETAKE", grade: 11, credits: 5 },
  { module: "Security", semester: "S2", type: "DS", session: "MAIN", grade: 9, credits: 5 },
  { module: "Security", semester: "S2", type: "Final", session: "MAIN", grade: 10, credits: 5 },
];

export default function Grades() {
  const [semester, setSemester] = useState("ALL");
  const [type, setType] = useState("ALL");
  const [session, setSession] = useState("ALL");

  const filtered = allGrades.filter((g) => {
    return (
      (semester === "ALL" || g.semester === semester) &&
      (type === "ALL" || g.type === type) &&
      (session === "ALL" || g.session === session)
    );
  });

  // 🎯 Average (/20)
  const avg =
    filtered.reduce((sum, g) => sum + g.grade, 0) /
    (filtered.length || 1);

  // 🎓 Credits earned (>=10)
  const earnedCredits = filtered
    .filter((g) => g.grade >= 10)
    .reduce((sum, g) => sum + g.credits, 0);

  const totalCredits = 60;

  const creditPercent = (earnedCredits / totalCredits) * 100;

  return (
    <div className="space-y-6 transition-colors duration-200">

      {/* 🔥 OVERVIEW */}
      <div className="bg-primary dark:bg-blue-900 text-white p-8 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl shadow-primary/20 transition-all">

        {/* LEFT */}
        <div className="flex items-center gap-8">
          <div className="w-24 h-24 rounded-full border-4 border-secondary flex flex-col items-center justify-center bg-white/5 backdrop-blur-sm">
            <span className="text-2xl font-black text-secondary tracking-tighter">{avg.toFixed(1)}</span>
            <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest leading-none">Avg</span>
          </div>

          <div>
            <h2 className="text-2xl font-black text-secondary tracking-tight uppercase">
              Academic Performance
            </h2>
            <p className="text-sm text-white/70 font-medium">Semester {semester === "ALL" ? "Overview" : semester}</p>
          </div>
        </div>

        {/* RIGHT (CREDITS) */}
        <div className="w-full md:w-1/3 bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
          <div className="flex justify-between items-end mb-2">
            <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Credits Earned</p>
            <p className="text-lg font-black text-secondary leading-none">
              {earnedCredits} <span className="text-xs font-bold text-white/50">/ {totalCredits}</span>
            </p>
          </div>

          <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
            <div
              className="bg-secondary h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(245,197,24,0.4)]"
              style={{ width: `${creditPercent}%` }}
            ></div>
          </div>
        </div>

      </div>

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

      {/* 🔥 TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow dark:shadow-black/20 border border-transparent dark:border-white/5 overflow-hidden">

        <div className="overflow-x-auto">
          <table className="w-full text-sm">

            <thead className="bg-slate-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              <tr>
                <th className="p-4 text-left font-bold uppercase tracking-wider">Module</th>
                <th className="text-left font-bold uppercase tracking-wider">Semester</th>
                <th className="text-center font-bold uppercase tracking-wider">Type</th>
                <th className="text-center font-bold uppercase tracking-wider">Session</th>
                <th className="p-4 text-right font-bold uppercase tracking-wider">Grade</th>
              </tr>
            </thead>

            <tbody className="divide-y dark:divide-gray-800">
              {filtered.map((g, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors">

                  <td className="p-4">
                    <p className="font-bold text-gray-900 dark:text-gray-100">{g.module}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Academic Year 2026</p>
                  </td>
                  
                  <td className="text-gray-600 dark:text-gray-400 font-medium">
                    {g.semester === "S1" ? "Semester 1" : "Semester 2"}
                  </td>

                  <td className="text-center">
                    <span className="px-3 py-1 text-[10px] font-black rounded-lg bg-primary/10 dark:bg-blue-400/10 text-primary dark:text-blue-400 uppercase tracking-tighter">
                      {g.type}
                    </span>
                  </td>

                  <td className="text-center">
                    <span className={`px-3 py-1 text-[10px] font-black rounded-lg uppercase tracking-tighter
                      ${g.session === "MAIN" 
                        ? "bg-secondary/20 dark:bg-yellow-400/10 text-dark dark:text-yellow-400" 
                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"}
                    `}>
                      {g.session}
                    </span>
                  </td>

                  <td className={`p-4 text-right font-black text-lg tracking-tighter ${g.grade < 10 ? "text-red-500" : "text-green-600 dark:text-green-500"}`}>
                    {g.grade}<span className="text-[10px] text-gray-400 ml-1">/20</span>
                  </td>

                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-12 text-center text-gray-400 dark:text-gray-600 font-medium italic">
                    No grade records found for the selected filters.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}