import React, { useState, useEffect } from 'react';
import { Plus, LayoutDashboard, CheckCircle, Users, Loader2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import ProjectCard from '../components/projects/ProjectCard';
import CreateProjectModal from '../components/projects/CreateProjectModal';

const Dashboard = () => {
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // === NEW STATE FOR STATS ===
  const [activeTasks, setActiveTasks] = useState({ todo: 0, inProgress: 0 });
  const [collaboratorsCount, setCollaboratorsCount] = useState(null);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [loadingCollaborators, setLoadingCollaborators] = useState(true);

  // Get current user from localStorage
  const getCurrentUser = () => {
    try {
      const userData = localStorage.getItem('user');
      if (userData) return JSON.parse(userData);
      return null;
    } catch {
      return null;
    }
  };

  const currentUser = getCurrentUser();

  // Fetch projects
  const fetchProjects = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        toast.error('Please log in again');
        return;
      }

      const response = await axios.get('https://smartcollab-backend.onrender.com/api/projects', {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProjects(response.data.projects || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
      toast.error('Failed to load projects');
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  // === NEW: Fetch Active Task Counts ===
  const fetchActiveTaskCounts = async () => {
    setLoadingTasks(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get('https://smartcollab-backend.onrender.com/api/tasks/my/active-counts', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setActiveTasks(response.data.counts);
    } catch (error) {
      console.error('Error fetching active tasks:', error);
      // toast.error('Failed to load active tasks');
    } finally {
      setLoadingTasks(false);
    }
  };

  // === NEW: Fetch Unique Collaborators Count ===
  const fetchCollaboratorsCount = async () => {
    setLoadingCollaborators(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get('https://smartcollab-backend.onrender.com/api/tasks/my/collaborators-count', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCollaboratorsCount(response.data.collaboratorsCount);
    } catch (error) {
      console.error('Error fetching collaborators count:', error);
      // toast.error('Failed to load team members');
    } finally {
      setLoadingCollaborators(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // === NEW: Fetch stats on mount and when projects load ===
  useEffect(() => {
    if (!loading) {
      fetchActiveTaskCounts();
      fetchCollaboratorsCount();
    }
  }, [loading]); // Only run after initial projects load

  // Handle new project creation
  const handleProjectCreated = (newProjectFromBackend) => {
    const userInitial = currentUser?.name 
      ? currentUser.name.trim().charAt(0).toUpperCase() 
      : 'Y';

    const formattedNewProject = {
      projectId: newProjectFromBackend.id,
      name: newProjectFromBackend.name,
      description: newProjectFromBackend.description || null,
      createdAt: newProjectFromBackend.createdAt,
      creator: {
        id: newProjectFromBackend.createdBy?.id || currentUser?.id || null,
        name: currentUser?.name || 'You',
      },
      yourRole: 'ADMIN',
      isCreatedByCurrentUser: true,
      creatorDisplayName: 'You',
      creatorInitial: userInitial,
    };

    setProjects((prev) => [formattedNewProject, ...prev]);

    toast.success('Project created successfully!');
  };

  // === Calculate total active tasks ===
  const totalActiveTasks = activeTasks.todo + activeTasks.inProgress;

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-base sm:text-lg text-gray-600 mt-2">
            Manage your projects and collaborate with your team
          </p>
        </div>
        <button
          onClick={() => setShowCreateProject(true)}
          className="flex items-center gap-3 px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-all font-semibold shadow-md hover:shadow-lg w-full sm:w-auto justify-center"
        >
          <Plus className="w-5 h-5" />
          New Project
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-600">Total Projects</h3>
            <LayoutDashboard className="w-8 h-8 text-gray-400" />
          </div>
          {loading ? (
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          ) : (
            <p className="text-4xl font-bold text-gray-900">{projects.length}</p>
          )}
        </div>

        {/* UPDATED: Active Tasks Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-600">Active Tasks</h3>
            <CheckCircle className="w-8 h-8 text-gray-400" />
          </div>
          {loadingTasks ? (
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          ) : (
            <>
              <p className="text-4xl font-bold text-gray-900">{totalActiveTasks}</p>
              <p className="text-sm text-gray-500 mt-2">
                {activeTasks.todo} To Do • {activeTasks.inProgress} In Progress
              </p>
            </>
          )}
          <p className="text-sm text-gray-500 mt-2">Across all projects</p>
        </div>

        {/* UPDATED: Team Members Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-600">Team Members</h3>
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          {loadingCollaborators ? (
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          ) : collaboratorsCount === null ? (
            <p className="text-4xl font-bold text-gray-900">—</p>
          ) : (
            <p className="text-4xl font-bold text-gray-900">{collaboratorsCount}</p>
          )}
          <p className="text-sm text-gray-500 mt-2">Collaborating with you</p>
        </div>
      </div>

      {/* Projects Section */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Your Projects</h2>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-black" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
            <p className="text-xl text-gray-600 mb-6">No projects yet</p>
            <button
              onClick={() => setShowCreateProject(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 font-medium"
            >
              <Plus className="w-5 h-5" />
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.projectId || project.id}
                project={project}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <CreateProjectModal
        isOpen={showCreateProject}
        onClose={() => setShowCreateProject(false)}
        onProjectCreated={handleProjectCreated}
      />
    </div>
  );
};

export default Dashboard;