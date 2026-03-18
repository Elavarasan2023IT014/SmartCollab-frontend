// src/components/NotificationPanel.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, AlertCircle, MessageSquare, Clock } from 'lucide-react';

const NotificationPanel = ({ 
  notifications, 
  loading, 
  onClose, 
  onMarkAsRead, 
  onMarkAllAsRead 
}) => {
  const navigate = useNavigate();

  const getIcon = (type) => {
    switch(type) {
      case 'TASK_ASSIGNED': return <AlertCircle className="w-5 h-5 text-blue-600" />;
      case 'MESSAGE_RECEIVED': return <MessageSquare className="w-5 h-5 text-green-600" />;
      case 'DEADLINE_APPROACHING': return <Clock className="w-5 h-5 text-orange-600" />;
      default: return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  // Group notifications by time period
  const groupNotifications = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const groups = {
      today: [],
      yesterday: [],
      last7Days: [],
      older: [],
    };

    notifications.forEach(notif => {
      const date = new Date(notif.createdAt);
      if (date >= today) {
        groups.today.push(notif);
      } else if (date >= yesterday) {
        groups.yesterday.push(notif);
      } else if (date >= sevenDaysAgo) {
        groups.last7Days.push(notif);
      } else {
        groups.older.push(notif);
      }
    });

    return groups;
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHrs < 24) return `${diffHrs}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleNotificationClick = async (notif) => {
    if (!notif.isRead) {
      await onMarkAsRead(notif.id);
    }
    onClose();

    if (notif.type === 'TASK_ASSIGNED' && notif.projectId) {
      navigate(`/project/${notif.projectId}`);
    }
    else if (notif.type === 'MESSAGE_RECEIVED' && notif.projectId) {
  navigate(`/project/${notif.projectId}`);
}
    // Add more types later (e.g., chat → /projects/:id/chat)
  };

  const groups = groupNotifications();
  const hasUnread = notifications.some(n => !n.isRead);

  return (
    <div className="fixed top-16 right-6 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden flex flex-col" style={{ maxHeight: '80vh' }}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gray-50 shrink-0">
        <h3 className="font-bold text-lg text-black">Notifications</h3>
        <div className="flex items-center gap-3">
          {hasUnread && (
            <button
              onClick={onMarkAllAsRead}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Mark all as read
            </button>
          )}
          <button onClick={onClose} className="text-gray-500 hover:text-black text-2xl leading-none">×</button>
        </div>
      </div>

      {/* Body - Scrollable */}
      <div className="overflow-y-auto flex-1">
        {loading ? (
          <div className="p-12 text-center text-gray-500">Loading notifications...</div>
        ) : notifications.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <Bell className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No notifications yet</p>
            <p className="text-sm mt-2">You're all caught up!</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {/* Today */}
            {groups.today.length > 0 && (
              <div>
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">Today</div>
                {groups.today.map(notif => (
                  <NotificationItem key={notif.id} notif={notif} onClick={handleNotificationClick} getIcon={getIcon} formatTime={formatTime} />
                ))}
              </div>
            )}

            {/* Yesterday */}
            {groups.yesterday.length > 0 && (
              <div>
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">Yesterday</div>
                {groups.yesterday.map(notif => (
                  <NotificationItem key={notif.id} notif={notif} onClick={handleNotificationClick} getIcon={getIcon} formatTime={formatTime} />
                ))}
              </div>
            )}

            {/* Last 7 Days */}
            {groups.last7Days.length > 0 && (
              <div>
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">Last 7 Days</div>
                {groups.last7Days.map(notif => (
                  <NotificationItem key={notif.id} notif={notif} onClick={handleNotificationClick} getIcon={getIcon} formatTime={formatTime} />
                ))}
              </div>
            )}

            {/* Older */}
            {groups.older.length > 0 && (
              <div>
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">Older</div>
                {groups.older.map(notif => (
                  <NotificationItem key={notif.id} notif={notif} onClick={handleNotificationClick} getIcon={getIcon} formatTime={formatTime} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Extracted reusable item
const NotificationItem = ({ notif, onClick, getIcon, formatTime }) => (
  <div
    onClick={() => onClick(notif)}
    className={`p-4 hover:bg-gray-50 transition-all cursor-pointer flex gap-3 ${
      !notif.isRead ? 'bg-blue-50' : 'bg-white'
    }`}
  >
    <div className="flex-shrink-0 mt-0.5">
      {getIcon(notif.type)}
    </div>
    <div className="flex-1 min-w-0">
      <div className="font-semibold text-sm text-black flex items-center justify-between">
        <span className="truncate">{notif.title}</span>
        {!notif.isRead && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
      </div>
      <p className="text-sm text-gray-700 mt-1 line-clamp-2">{notif.message}</p>
      <span className="text-xs text-gray-500 mt-2 block">{formatTime(notif.createdAt)}</span>
    </div>
  </div>
);

export default NotificationPanel;