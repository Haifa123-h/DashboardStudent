import React from 'react';

const ExamCard = ({ exam }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border-t-4 border-indigo-500 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="text-md font-bold text-gray-900">{exam.module}</h4>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${exam.type === 'EXAM' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
            {exam.type}
          </span>
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-primary-600">{exam.date}</p>
          <p className="text-xs text-gray-500">{exam.time}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-gray-500 text-xs mt-4 pt-3 border-t border-gray-50">
        <span className="opacity-70">📍 Room:</span>
        <span className="font-semibold">{exam.room}</span>
      </div>
    </div>
  );
};

export default ExamCard;
