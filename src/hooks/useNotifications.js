// src/hooks/useNotifications.js
import { useState, useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import axios from 'axios';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  // Extract current userId from JWT
  const getCurrentUserId = () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return null;
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.userId;
    } catch {
      return null;
    }
  };

  const currentUserId = getCurrentUserId();

  // Fetch initial notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const res = await axios.get('https://smartcollab-backend.onrender.com/api/notifications', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setNotifications(res.data.data || []);
        setUnreadCount(res.data.data.filter(n => !n.isRead).length || 0);
      } catch (err) {
        console.error('Failed to load notifications:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  // Real-time updates
  useEffect(() => {
    if (!socket || !currentUserId) return;

    socket.on('newNotification', (newNotif) => {
      // CRITICAL: Ignore if this is a message I sent myself
      if (
        newNotif.type === 'MESSAGE_RECEIVED' &&
        newNotif.senderId === currentUserId
      ) {
        return; // Do not add to my notifications
      }

      setNotifications(prev => [newNotif, ...prev]);
      if (!newNotif.isRead) {
        setUnreadCount(prev => prev + 1);
      }
    });

    socket.on('unreadCountUpdated', () => {
      // Optional: refetch count if needed
      // Or just rely on newNotification logic
    });

    return () => {
      socket.off('newNotification');
      socket.off('unreadCountUpdated');
    };
  }, [socket, currentUserId]);

  const markAsRead = async (notificationId) => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.patch(
        `https://smartcollab-backend.onrender.com/api/notifications/${notificationId}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setNotifications(prev =>
        prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  };

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.patch(
        'https://smartcollab-backend.onrender.com/api/notifications/read-all',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    markAsRead,
    markAllAsRead,
  };
};