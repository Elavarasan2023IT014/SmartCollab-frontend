import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Loader2, AlertCircle, Users, MessageSquare, LayoutGrid } from 'lucide-react';

import Board from '../components/kanban/Board';
import MembersList from '../components/members/MemberList';
import GroupChat from '../components/chat/GroupChat';

const ProjectDetail = () => {
  const { id: projectId } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('kanban');
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      if (!projectId) return;

      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          toast.error('Please log in');
          navigate('/login');
          return;
        }

        const response = await axios.get(`https://smartcollab-backend.onrender.com/api/projects/${projectId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setProject(response.data.project);
      } catch (err) {
        const msg = err.response?.data?.message || 'Failed to load project';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId, navigate]);

  const getInitials = (name) => {
    if (!name) return '??';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-12 h-12 animate-spin text-black" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-7xl mx-auto py-16 px-4">
        <div className="text-center">
          <AlertCircle className="w-20 h-20 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            {error || 'Project Not Found'}
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            The project may have been deleted or you don't have access.
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 font-medium transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Header Section - Improved Alignment */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8">
          {/* Project Title & Description */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{project.name}</h1>
            {project.description ? (
              <p className="text-lg text-gray-600 leading-relaxed max-w-3xl">
                {project.description}
              </p>
            ) : (
              <p className="text-gray-500 italic">No description added yet.</p>
            )}
          </div>

          {/* Creator + Current User Info - Clean & Aligned */}
          <div className="flex flex-col items-end">
            {/* Creator Info */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center text-sm font-semibold"
                title={project.creator?.name}
              >
                {getInitials(project.creator?.name)}
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Created by</p>
                <p className="font-medium text-gray-900">
                  {project.creator?.name || 'Unknown'}
                </p>
              </div>
            </div>

            {/* Current User Role & Label */}
            <div className="text-center">
              <span
                className={`inline-flex px-4 py-1.5 rounded-full text-sm font-semibold ${
                  project.yourRole === 'ADMIN'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {project.yourRole === 'ADMIN' ? 'Admin' : 'Member'}
              </span>
              <p className="text-sm text-gray-500 mt-2">You</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-300 mb-8">
        <div className="flex gap-12">
          <button
            onClick={() => setActiveTab('kanban')}
            className={`flex items-center gap-3 pb-4 px-1 border-b-4 font-medium text-base transition-all duration-200 ${
              activeTab === 'kanban'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <LayoutGrid className="w-5 h-5" />
            Kanban Board
          </button>

          <button
            onClick={() => setActiveTab('members')}
            className={`flex items-center gap-3 pb-4 px-1 border-b-4 font-medium text-base transition-all duration-200 ${
              activeTab === 'members'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Users className="w-5 h-5" />
            Members
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-3 pb-4 px-1 border-b-4 font-medium text-base transition-all duration-200 ${
              activeTab === 'chat'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Team Chat
          </button>
        </div>
      </div>
      
      <div className="min-h-screen">
        {activeTab === 'kanban' && <Board projectId={projectId} isAdmin={project.yourRole === 'ADMIN'} />}
        {activeTab === 'members' && <MembersList projectId={projectId} />}
        {activeTab === 'chat' && <GroupChat projectId={projectId} />}
      </div>
    </div>
  );
};

export default ProjectDetail;