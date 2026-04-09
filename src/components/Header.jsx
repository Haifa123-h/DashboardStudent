import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="bg-white dark:bg-slate-900 px-6 py-4 shadow-sm dark:shadow-black/50 flex justify-between items-center transition-colors duration-200 border-b border-white/5 dark:border-white/10">

      <input
        type="text"
        placeholder="Search for modules, grades..."
        className="border dark:border-gray-800 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4 py-2 rounded-xl w-1/3 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
      />

      <div className="flex items-center gap-6">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-gray-800 text-gray-600 dark:text-yellow-400 hover:bg-slate-200 dark:hover:bg-gray-700 transition-all font-bold text-lg"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        <button className="bg-secondary text-dark px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-secondary/20 hover:scale-105 active:scale-95 transition-all">
          EXAMS
        </button>

        <div className="w-10 h-10 bg-primary dark:bg-blue-600 rounded-full border-2 border-white dark:border-gray-700 shadow-md flex items-center justify-center font-bold text-white text-xs">
          AS
        </div>
      </div>

    </div>
  );
}