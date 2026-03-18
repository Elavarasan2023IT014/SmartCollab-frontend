import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useSocket } from '../../context/SocketContext';

const GroupChat = ({ projectId }) => {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [typingUsers, setTypingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const socket = useSocket();

  // Get current user from JWT
  const getCurrentUser = () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return null;
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        userId: payload.userId,
        userName: payload.name || payload.username || 'You'
      };
    } catch {
      return null;
    }
  };

  const currentUser = getCurrentUser();
  const currentUserId = currentUser?.userId;
  const currentUserName = currentUser?.userName;

  // Load previous messages
  useEffect(() => {
    const fetchMessages = async () => {
      if (!projectId) return;
      try {
        setLoading(true);
        const token = localStorage.getItem('authToken');
        const res = await axios.get(`https://smartcollab-backend.onrender.com/api/chat/${projectId}/messages`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMessages(res.data.messages || []);
      } catch (err) {
        toast.error('Failed to load messages');
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();
  }, [projectId]);

  // Socket setup
  useEffect(() => {
    if (!socket || !projectId || !currentUserId) return;

    socket.emit('joinProject', projectId);

    const handleNewMessage = (newMsg) => {
      setMessages((prev) => {
        // Prevent duplicate: if message with same _id already exists, skip
        if (prev.some((m) => m._id === newMsg._id)) {
          return prev;
        }
        return [...prev, newMsg];
      });
    };

    socket.on('newMessage', handleNewMessage);

    socket.on('typingUpdate', (typingNames) => {
      const othersTyping = typingNames.filter(name => name !== currentUserName);
      setTypingUsers(othersTyping);
    });

    return () => {
      socket.off('newMessage', handleNewMessage);
      socket.off('typingUpdate');
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [socket, projectId, currentUserId, currentUserName]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUsers]);

  // Typing indicator
  const emitTyping = useCallback((isTyping) => {
    if (!socket || !projectId || !currentUserId || !currentUserName) return;
    socket.emit('typing', {
      projectId,
      isTyping,
      userId: currentUserId,
      userName: currentUserName
    });
  }, [socket, projectId, currentUserId, currentUserName]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setMessage(value);

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    if (value.trim()) {
      emitTyping(true);
      typingTimeoutRef.current = setTimeout(() => emitTyping(false), 2000);
    } else {
      emitTyping(false);
    }
  };

  // Send message
  const handleSend = async () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    try {
      const token = localStorage.getItem('authToken');
      const res = await axios.post(
        `https://smartcollab-backend.onrender.com/api/chat/${projectId}/send`,
        { message: trimmedMessage },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Optimistically add the message from API response (includes _id, createdAt, etc.)
      setMessages((prev) => {
        // Safety: avoid duplicate if somehow already there
        if (prev.some(m => m._id === res.data._id)) return prev;
        return [...prev, res.data];
      });

      setMessage('');
      emitTyping(false);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    } catch (err) {
      toast.error('Failed to send message');
      console.error(err);
    }
  };

  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]?.toUpperCase()).join('').slice(0, 2) || '??';
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getTypingText = () => {
    if (typingUsers.length === 0) return null;
    if (typingUsers.length === 1) return `${typingUsers[0]} is typing`;
    if (typingUsers.length === 2) return `${typingUsers[0]} and ${typingUsers[1]} are typing`;
    return 'Several people are typing';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[600px] bg-gray-50">
        <div className="text-gray-500">Loading chat...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[600px] bg-gray-50 rounded-lg overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-200 flex-shrink-0">
        <h2 className="text-lg font-semibold text-gray-900">Team Chat</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-3">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400 text-sm">No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isCurrentUser = msg.senderId === currentUserId;
            return (
              <div
                key={msg._id}
                className={`flex gap-2 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isCurrentUser && (
                  <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0 mt-1">
                    {getInitials(msg.senderName)}
                  </div>
                )}
                <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'} max-w-[70%]`}>
                  {!isCurrentUser && (
                    <span className="text-xs font-medium text-gray-700 mb-1 px-2">
                      {msg.senderName}
                    </span>
                  )}
                  <div
                    className={`px-4 py-2 rounded-lg shadow-sm ${
                      isCurrentUser
                        ? 'bg-black text-white rounded-br-none'
                        : 'bg-white text-gray-900 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm leading-relaxed break-words">{msg.message}</p>
                    <div className={`text-[10px] mt-1 ${isCurrentUser ? 'text-gray-300' : 'text-gray-500'} text-right`}>
                      {formatTime(msg.createdAt)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Typing Indicator */}
      {getTypingText() && (
        <div className="px-4 py-2 text-xs text-gray-500 italic flex items-center">
          {getTypingText()}
          <span className="ml-1 inline-block animate-pulse">...</span>
        </div>
      )}

      {/* Input */}
      <div className="bg-white px-4 py-3 border-t border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={message}
            onChange={handleInputChange}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-gray-400 focus:bg-white transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className={`p-2.5 rounded-full transition-all ${
              message.trim()
                ? 'bg-black text-white hover:bg-gray-800 active:scale-95'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroupChat;