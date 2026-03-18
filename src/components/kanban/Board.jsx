// src/components/kanban/Board.jsx
import React, { useState, useEffect } from 'react';
import { Plus, Loader2, LayoutDashboard } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import ListColumn from './ListColumn';
import CreateTaskModal from './CreateTaskModal';
import { useSocket } from '../../context/SocketContext';
import { useLocation } from 'react-router-dom'; // ← NEW: For reading URL params

const Board = ({ projectId, isAdmin }) => {
  const [boards, setBoards] = useState([]); // Always an array
  const [loading, setLoading] = useState(true);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  const socket = useSocket();
  const location = useLocation(); // ← NEW: To read ?highlightTask=

  const fetchBoardData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      if (!token) {
        toast.error('Please log in');
        return;
      }

      const response = await axios.get(`https://smartcollab-backend.onrender.com/api/tasks/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = response.data;

      let boardList = [];
      if (Array.isArray(data)) {
        boardList = data;
      } else if (data && Array.isArray(data.tasks)) {
        boardList = data.tasks;
      } else if (data && data.board) {
        boardList = [data.board];
      }

      setBoards(boardList);

      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setCurrentUserId(payload.userId);
      } catch (e) {
        console.error('Failed to parse JWT');
      }
    } catch (err) {
      console.error('Error fetching board:', err);
      toast.error(err.response?.data?.message || 'Failed to load board');
      setBoards([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) fetchBoardData();
  }, [projectId]);

  // ==================== SOCKET.IO REAL-TIME UPDATES ====================
  useEffect(() => {
    if (!socket || !projectId) return;

    socket.emit('joinProject', projectId);

    socket.on('taskCreated', (newTask) => {
      setBoards(prevBoards => {
        if (prevBoards.length === 0) return prevBoards;

        const updatedBoards = [...prevBoards];
        const board = updatedBoards[0];
        const targetList = board.lists.find(list => list.id === newTask.listId);

        if (targetList) {
          targetList.tasks.unshift({
            ...newTask,
            assignedTo: newTask.assignedTo || null,
          });
        }

        return updatedBoards;
      });
    });

    socket.on('taskUpdated', (updatedTask) => {
      setBoards(prevBoards => {
        if (prevBoards.length === 0) return prevBoards;

        const updatedBoards = [...prevBoards];
        const board = updatedBoards[0];

        board.lists.forEach(list => {
          list.tasks = list.tasks.filter(t => t.id !== updatedTask.id);
        });

        const targetList = board.lists.find(list => list.id === updatedTask.listId);
        if (targetList) {
          targetList.tasks.unshift(updatedTask);
        }

        return updatedBoards;
      });
    });

    return () => {
      socket.off('taskCreated');
      socket.off('taskUpdated');
    };
  }, [socket, projectId]);
  // ======================================================================

  // ==================== NEW: Highlight Task from Notification Click ====================
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const highlightTaskId = params.get('highlightTask');

    if (highlightTaskId && boards.length > 0) {
      // Wait a tiny bit for DOM to render tasks
      const timer = setTimeout(() => {
        const taskElement = document.getElementById(`task-card-${highlightTaskId}`);
        if (taskElement) {
          taskElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

          // Add glowing highlight
          taskElement.classList.add('ring-4', 'ring-blue-500', 'ring-offset-4', 'bg-blue-50', 'transition-all');

          // Remove highlight after 4 seconds
          setTimeout(() => {
            taskElement.classList.remove('ring-4', 'ring-blue-500', 'ring-offset-4', 'bg-blue-50');
          }, 4000);
        }
      }, 300);

      // Optional: Clean URL after highlight (remove ?highlightTask=...)
      window.history.replaceState({}, '', `/projects/${projectId}`);

      return () => clearTimeout(timer);
    }
  }, [location.search, boards, projectId]);
  // ====================================================================================

  const getStatusFromListName = (listName) => {
    const map = {
      'To Do': 'TODO',
      'TODO': 'TODO',
      'In Progress': 'IN_PROGRESS',
      'IN_PROGRESS': 'IN_PROGRESS',
      'Done': 'DONE',
      'DONE': 'DONE',
    };
    return map[listName?.trim()] || 'TODO';
  };

  const handleStatusUpdate = async (taskId, newListId) => {
    if (!boards.length) return;

    const currentBoard = boards[0];
    const targetList = currentBoard.lists?.find(l => l.id === newListId);
    if (!targetList) {
      toast.error('Target list not found');
      return;
    }

    const newStatus = getStatusFromListName(targetList.name);

    setBoards(prevBoards => {
      if (!prevBoards.length) return prevBoards;

      return prevBoards.map(board => ({
        ...board,
        lists: board.lists.map(list => {
          const filteredTasks = list.tasks.filter(t => t.id !== taskId);

          if (list.id === newListId) {
            const taskToMove = board.lists
              .flatMap(l => l.tasks)
              .find(t => t.id === taskId);

            if (taskToMove) {
              return {
                ...list,
                tasks: [{ ...taskToMove, listId: newListId, status: newStatus }, ...filteredTasks]
              };
            }
          }

          return { ...list, tasks: filteredTasks };
        })
      }));
    });

    try {
      const token = localStorage.getItem('authToken');
      await axios.patch(
        `https://smartcollab-backend.onrender.com/api/tasks/${projectId}/${taskId}/status`,
        { listId: newListId, status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to move task');
      fetchBoardData();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 animate-spin text-black" />
      </div>
    );
  }

  if (!boards || boards.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No board available for this project
      </div>
    );
  }

  const board = boards[0];
  const lists = board.lists || [];
  const totalTasks = lists.reduce((sum, list) => sum + (list.tasks?.length || 0), 0);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">{board.name || 'Project Board'}</h2>
        {isAdmin && (
          <button
            onClick={() => setShowCreateTask(true)}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        )}
      </div>

      {totalTasks === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
          <LayoutDashboard className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">No tasks yet</h3>
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
            Get started by creating your first task. This will bring your project board to life!
          </p>
          {isAdmin && (
            <button
              onClick={() => setShowCreateTask(true)}
              className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-xl hover:bg-gray-800 font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
            >
              <Plus className="w-6 h-6" />
              Create Your First Task
            </button>
          )}
        </div>
      ) : (
        <div className="flex gap-6 overflow-x-auto pb-4">
          {lists
            .sort((a, b) => (a.position || 0) - (b.position || 0))
            .map(list => (
              <ListColumn
                key={list.id}
                list={list}
                currentUserId={currentUserId}
                isAdmin={isAdmin}
                onDropTask={handleStatusUpdate}
              />
            ))}
        </div>
      )}

      <CreateTaskModal
        isOpen={showCreateTask}
        onClose={() => {
          setShowCreateTask(false);
          fetchBoardData();
        }}
        projectId={projectId}
        onTaskCreated={() => fetchBoardData()}
        isAdmin={isAdmin}
      />
    </div>
  );
};

export default Board;