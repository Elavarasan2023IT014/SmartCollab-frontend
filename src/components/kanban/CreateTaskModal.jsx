// src/components/kanban/CreateTaskModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const CreateTaskModal = ({ isOpen, onClose, projectId, onTaskCreated, isAdmin }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM',
    dueDate: '',
    assignedToEmail: ''
  });
  const [members, setMembers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && projectId) {
      const fetchMembers = async () => {
        try {
          setLoading(true);
          const token = localStorage.getItem('authToken');
          if (!token) return;

          const res = await axios.get(`https://smartcollab-backend.onrender.com/api/projects/${projectId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          setMembers(res.data.project.members || []);

          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            setCurrentUserId(payload.userId);
          } catch (e) {
            setCurrentUserId(null);
          }
        } catch (err) {
          toast.error('Failed to load members');
        } finally {
          setLoading(false);
        }
      };
      fetchMembers();
    }
  }, [isOpen, projectId]);

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }

    if (!isAdmin) {
      toast.error('Only admins can create tasks');
      return;
    }

    setSubmitting(true);
    let newTaskId = null;

    try {
      const token = localStorage.getItem('authToken');

      // Step 1: Create the task (unassigned first)
      const createResponse = await axios.post(
        `https://smartcollab-backend.onrender.com/api/tasks/${projectId}`,
        {
          title: formData.title.trim(),
          description: formData.description || null,
          priority: formData.priority,
          dueDate: formData.dueDate || null,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Extract task ID from created task (adjust based on your actual response)
      // Assuming the response returns the full task object
      newTaskId = createResponse.data.id || createResponse.data.task?.id;

      if (!newTaskId) {
        throw new Error('Failed to get created task ID');
      }

      // Step 2: If assignee selected, assign the task using the dedicated endpoint
      if (formData.assignedToEmail) {
        await axios.patch(
          `https://smartcollab-backend.onrender.com/api/tasks/${projectId}/${newTaskId}/assign`,
          { assignedToEmail: formData.assignedToEmail },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success('Task created and assigned successfully!');
      } else {
        toast.success('Task created successfully!');
      }

      // Reset form and close
      setFormData({
        title: '',
        description: '',
        priority: 'MEDIUM',
        dueDate: '',
        assignedToEmail: ''
      });
      onClose();
      onTaskCreated?.(); // This triggers board refresh
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      toast.error(message);
      console.error('Task creation error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const getMemberDisplayName = (member) => {
    if (member.id === currentUserId) {
      return member.role === 'ADMIN' ? 'You (Admin)' : 'You';
    }
    return member.name || member.email;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Create New Task</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Task Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter task title"
              disabled={submitting}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none"
              placeholder="Enter task description"
              disabled={submitting}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                disabled={submitting}
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Due Date (Optional)</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                disabled={submitting}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Assign To (Optional)</label>
            {loading ? (
              <div className="text-sm text-gray-500">Loading members...</div>
            ) : (
              <select
                value={formData.assignedToEmail}
                onChange={(e) => setFormData({ ...formData, assignedToEmail: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                disabled={submitting}
              >
                <option value="">Unassigned</option>
                {members.map(member => (
                  <option key={member.id} value={member.email}>
                    {getMemberDisplayName(member)}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            disabled={submitting}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting || !isAdmin}
            className="px-6 py-2 text-sm font-medium text-white bg-black hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {submitting ? 'Creating...' : 'Create Task'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTaskModal;