import React from 'react';

const NotificationList = ({ notifications }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Notifications</h3>
      <div className="space-y-4">
        {notifications.map((notif) => (
          <div key={notif.id} className="flex items-start gap-3 p-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 rounded-lg transition-colors">
            <div className={`w-2 h-2 mt-2 rounded-full ${notif.type === 'warning' ? 'bg-amber-500' : 'bg-primary-500'}`} />
            <div>
              <p className="text-sm font-semibold text-gray-800">{notif.title}</p>
              <p className="text-xs text-gray-600 mt-1">{notif.message}</p>
              <p className="text-[10px] text-gray-400 mt-2">{notif.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationList;
