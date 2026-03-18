// src/components/kanban/ListColumn.jsx
import React from 'react';
import { Plus } from 'lucide-react';
import TaskCard from './TaskCard';

const ListColumn = ({ list, currentUserId, isAdmin, onDropTask }) => {
  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-gray-100');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('bg-gray-100');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-gray-100');

    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onDropTask(taskId, list.id);
    }
  };

  return (
    <div
      className="bg-gray-50 rounded-lg p-4 min-w-[320px] transition-colors"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-900">{list.name}</h3>
          <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
            {list.tasks.length}
          </span>
        </div>
        <button className="p-1 hover:bg-gray-200 rounded">
          <Plus className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      <div className="space-y-3 min-h-[200px]">
        {list.tasks.map(task => (
          // === ONLY ADDITION: Wrapper div with unique ID for highlighting ===
          <div key={task.id} id={`task-card-${task.id}`}>
            <TaskCard
              task={task}
              isCurrentUserTask={task.assignedToId === currentUserId}
              isAdmin={isAdmin}
            />
          </div>
          // ==================================================================
        ))}

        {list.tasks.length === 0 && (
          <div className="text-center py-8 text-sm text-gray-400">
            No tasks yet
          </div>
        )}
      </div>
    </div>
  );
};

export default ListColumn;