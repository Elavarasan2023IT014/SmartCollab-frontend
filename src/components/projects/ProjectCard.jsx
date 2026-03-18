import React from 'react';
import { MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  // project comes from getUserProjectsService
  const {
    projectId,
    name,
    description,
    creator,
    createdAt,
    yourRole = 'MEMBER', // fallback
  } = project;

  // Helper to get initials from name
  const getInitials = (fullName) => {
    if (!fullName) return '??';
    const names = fullName.trim().split(' ');
    const initials = names.map(n => n.charAt(0).toUpperCase()).join('');
    return initials.slice(0, 2);
  };

  // Format created date (optional nice touch)
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      onClick={() => navigate(`/project/${projectId}`)}
      className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
    >
      {/* Header: Name + Menu */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-black transition-colors">
          {name || 'Untitled Project'}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation(); // Prevent navigating when clicking menu
            // Future: open project options menu
          }}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
        >
          <MoreVertical className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Description */}
      {description ? (
        <p className="text-sm text-gray-600 mb-6 line-clamp-3">{description}</p>
      ) : (
        <p className="text-sm text-gray-400 italic mb-6">No description</p>
      )}

      {/* Footer: Creator, Role, Avatar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Creator Avatar */}
          <div
            className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold shadow-sm"
            title={creator?.name || 'Unknown'}
          >
            {getInitials(creator?.name)}
          </div>

          <div>
            <p className="text-xs text-gray-500">Created by</p>
            <p className="text-sm font-medium text-gray-900">
              {creator?.name?.split(' ')[0] || 'Unknown'}
            </p>
          </div>
        </div>

        {/* Your Role Badge */}
        <div className="flex flex-col items-end">
          <span
            className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
              yourRole === 'ADMIN'
                ? 'bg-purple-100 text-purple-800'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {yourRole === 'ADMIN' ? 'Admin' : 'Member'}
          </span>
          {/* Optional: show created date */}
          <span className="text-xs text-gray-400 mt-1">
            {formatDate(createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;