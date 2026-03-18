// src/components/board/TaskCard.jsx (Modified)
import React from 'react';
import { MoreVertical, Calendar } from 'lucide-react';

const TaskCard = ({ task, isCurrentUserTask, isAdmin }) => {
  const isDraggable = isCurrentUserTask || isAdmin;

  const handleDragStart = (e) => {
    if (!isDraggable) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('taskId', task.id);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-red-100 text-red-800';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800';
      case 'LOW':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const options = { month: 'short', day: 'numeric' };
    return date.toLocaleDateString(undefined, options);
  };

  const getInitials = (name) => {
    if (!name) return '??';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const assigneeName = task.assignedTo ? task.assignedTo.name : null;
  const displayAssignee = isCurrentUserTask ? 'You' : assigneeName;

  return (
    <div
      draggable={isDraggable}
      onDragStart={handleDragStart}
      className={`
        bg-white rounded-lg border p-4 hover:shadow-md transition-all
        ${isCurrentUserTask ? 'border-black border-2 shadow-lg ring-2 ring-black ring-opacity-20' : 'border-gray-200'}
        ${isDraggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-not-allowed opacity-80'}
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-sm font-medium text-gray-900 flex-1">Title : {task.title}</h4>
        <button className="p-1 hover:bg-gray-100 rounded">
          <MoreVertical className="w-3 h-3 text-gray-400" />
        </button>
      </div>

      {task.description && (
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">Description : {task.description}</p>
      )}

      {/* Assigned To Label */}
      {task.assignedTo && (
        <div className="mb-3 text-xs text-gray-600">
          <span className="font-medium">Assigned to:</span>{' '}
          <span className="font-semibold text-gray-900">{displayAssignee}</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
          {task.dueDate && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              {formatDate(task.dueDate)}
            </div>
          )}
        </div>

        {task.assignedTo && (
          <div
            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-700 shadow-sm"
            title={assigneeName || 'You'}
          >
            {getInitials(assigneeName || 'You')}
          </div>
        )}
      </div>

      {isCurrentUserTask && (
        <div className="mt-3 text-xs text-center text-black font-medium bg-gray-100 py-1.5 rounded">
          Your Task — Drag to move
        </div>
      )}
    </div>
  );
};

export default TaskCard;