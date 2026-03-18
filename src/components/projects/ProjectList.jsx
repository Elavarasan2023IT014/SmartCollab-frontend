import React from 'react';
import ProjectCard from './ProjectCard';

const ProjectList = ({ projects = [] }) => {
  if (!projects || projects.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No projects found.</p>
        <p className="text-gray-400 mt-2">Create your first project to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {projects.map((project) => (
        <ProjectCard
          key={project.projectId} // Important: use projectId from backend
          project={project}
        />
      ))}
    </div>
  );
};

export default ProjectList;