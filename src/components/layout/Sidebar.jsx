import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          toast.error('Please log in');
          navigate('/login');
          return;
        }

        const response = await axios.get('https://smartcollab-backend.onrender.com/api/projects', {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Normalize projects data
        const fetchedProjects = (response.data.projects || response.data || []).map(project => ({
          id: project.id || project._id,
          projectId: project.projectId || project.id || project._id,
          name: project.name || 'Untitled Project',
          // Use actual members array length if available
          memberCount: project.members 
            ? project.members.length 
            : project.memberCount || 0, // fallback if backend sends memberCount
        }));

        setProjects(fetchedProjects);
      } catch (err) {
        console.error('Failed to fetch projects:', err);
        toast.error('Failed to load projects');
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [navigate]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="h-16 border-b border-gray-200 flex items-center px-6">
          <h1 className="text-xl font-bold text-gray-900">SmartCollab</h1>
        </div>

        <div className="p-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors mb-2"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </Link>
        </div>

        <div className="px-4 pb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Projects
            </h3>
          </div>

          <div className="space-y-1">
            {loading ? (
              <>
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="block px-4 py-2.5 text-sm text-gray-700 bg-gray-50 rounded-lg animate-pulse"
                  >
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                ))}
              </>
            ) : projects.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">
                No projects yet
              </p>
            ) : (
              projects.map(project => (
                <Link
                  key={project.id}
                  to={`/project/${project.projectId || project.id}`}
                  className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium truncate">{project.name}</span>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                      {project.memberCount}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;