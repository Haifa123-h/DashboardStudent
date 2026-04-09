import React from 'react';

const RequestTable = ({ requests }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-md">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b border-gray-100">
          <tr>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Subject</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-center">Status</th>
            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {requests.map((req) => (
            <tr key={req.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 text-sm text-gray-500">{req.date}</td>
              <td className="px-6 py-4">
                <p className="text-sm font-semibold text-gray-800">{req.subject}</p>
                <p className={`text-[10px] font-bold uppercase ${req.priority === 'high' ? 'text-red-500' : req.priority === 'medium' ? 'text-amber-500' : 'text-green-500'}`}>
                  {req.priority} priority
                </p>
              </td>
              <td className="px-6 py-4 text-center">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  req.status === 'approved' ? 'bg-green-100 text-green-600' : 
                  req.status === 'rejected' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
                }`}>
                  {req.status}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <button className="text-sm font-bold text-primary-600 hover:text-primary-800">View Details</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RequestTable;
