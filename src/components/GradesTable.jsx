import React from 'react';

const GradesTable = ({ grades }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-md">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Module</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Type</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Session</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Semester</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Grade</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {grades.map((grade) => (
            <tr key={grade.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 text-sm font-semibold text-gray-800">{grade.module}</td>
              <td className="px-6 py-4 text-xs text-gray-500">
                <span className={`px-2 py-1 rounded-md ${grade.type === 'EXAM' ? 'bg-orange-50 text-orange-600' : 'bg-cyan-50 text-cyan-600'}`}>
                  {grade.type}
                </span>
              </td>
              <td className="px-6 py-4 text-xs text-gray-500">{grade.session}</td>
              <td className="px-6 py-4 text-xs text-gray-500">{grade.semester}</td>
              <td className={`px-6 py-4 text-sm font-bold text-right ${grade.grade >= 10 ? 'text-green-600' : 'text-red-600'}`}>
                {grade.grade.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GradesTable;
