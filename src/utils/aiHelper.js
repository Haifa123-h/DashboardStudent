import { grades } from '../data/grades';
import { exams } from '../data/exams';

export const getWeakestModule = () => {
  const moduleGrades = {};
  
  grades.forEach(g => {
    if (!moduleGrades[g.module]) {
      moduleGrades[g.module] = { total: 0, count: 0 };
    }
    moduleGrades[g.module].total += g.grade;
    moduleGrades[g.module].count += 1;
  });

  let weakest = null;
  let minAvg = 20;

  for (const module in moduleGrades) {
    const avg = moduleGrades[module].total / moduleGrades[module].count;
    if (avg < minAvg) {
      minAvg = avg;
      weakest = module;
    }
  }

  return weakest || "None";
};

export const getExamSummary = () => {
  const now = new Date();
  const futureExams = exams
    .filter(e => new Date(e.date) > now)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  if (futureExams.length === 0) return "No upcoming exams.";

  const nextExamDate = new Date(futureExams[0].date);
  const diffDays = Math.ceil((nextExamDate - now) / (1000 * 60 * 60 * 24));
  
  const lastExamDate = new Date(futureExams[futureExams.length - 1].date);
  const durationDays = Math.ceil((lastExamDate - nextExamDate) / (1000 * 60 * 60 * 24)) + 1;

  return `Exams start in ${diffDays} days and last ${durationDays} days.`;
};
