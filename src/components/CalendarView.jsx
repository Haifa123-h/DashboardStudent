import React from 'react';
import ExamCard from './ExamCard';

const CalendarView = ({ exams }) => {
  // Simple view of exams as a list for now, styled to look like a calendar schedule
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-50">
        <h3 className="font-bold text-gray-900">June 2024</h3>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">◀</button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">▶</button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exams.map(exam => (
          <ExamCard key={exam.id} exam={exam} />
        ))}
      </div>
    </div>
  );
};

export default CalendarView;
