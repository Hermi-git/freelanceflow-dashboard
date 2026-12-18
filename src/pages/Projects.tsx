import { useEffect, useState } from 'react';
import { Plus, MagnifyingGlass, FunnelSimple } from '@phosphor-icons/react';
import ProjectsTable from '../components/projects/ProjectsTable';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectsStats from '../components/projects/ProjectsStats';
import SectionCard from '../components/ui/SectionCard';
import { projects } from '../data/mockData';

export default function Projects() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    document.title = 'Projects - FreelanceFlow';
    
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNewProject = () => {
    alert('New Project functionality coming soon!');
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground mb-2">
          Projects
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Manage your client projects and track progress
        </p>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <MagnifyingGlass 
              size={20} 
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
            />
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              aria-label="Search projects"
              disabled
            />
          </div>

          {/* Filter Button */}
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg bg-card text-foreground text-sm font-medium hover:bg-muted transition-colors"
            aria-label="Filter projects"
            disabled
          >
            <FunnelSimple size={18} weight="bold" />
            <span className="hidden sm:inline">Filter</span>
          </button>
        </div>

        {/* New Project Button */}
        <button
          type="button"
          onClick={handleNewProject}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium text-sm hover:bg-primary-dark transition-colors shadow-sm w-full sm:w-auto justify-center"
          aria-label="Create new project"
        >
          <Plus size={20} weight="bold" />
          New Project
        </button>
      </div>

      {/* Stats Summary */}
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
        <ProjectsStats projects={projects} />
      </div>

      {/* Projects Display */}
      {projects.length === 0 ? (
        <SectionCard>
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">No projects found</p>
            <button
              type="button"
              onClick={handleNewProject}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium text-sm hover:bg-primary-dark transition-colors"
            >
              <Plus size={20} weight="bold" />
              Create Your First Project
            </button>
          </div>
        </SectionCard>
      ) : (
        <SectionCard>
          {isMobile ? (
            /* Mobile: Card View */
            <div className="space-y-4">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            /* Desktop: Table View */
            <ProjectsTable projects={projects} />
          )}
        </SectionCard>
      )}
    </div>
  );
}
