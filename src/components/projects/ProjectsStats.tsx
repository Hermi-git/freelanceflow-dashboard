import { type Project } from '../../data/mockData';

interface ProjectsStatsProps {
  projects: Project[];
}

export default function ProjectsStats({ projects }: ProjectsStatsProps) {
  const stats = {
    active: projects.filter(p => p.status === 'active').length,
    completed: projects.filter(p => p.status === 'completed').length,
    'on-hold': projects.filter(p => p.status === 'on-hold').length,
    pending: projects.filter(p => p.status === 'pending').length,
  };

  return (
    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-green-500" />
        <span className="font-medium text-foreground">{stats.active}</span>
        <span>Active</span>
      </div>
      <span className="text-border">•</span>
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-blue-500" />
        <span className="font-medium text-foreground">{stats.completed}</span>
        <span>Completed</span>
      </div>
      <span className="text-border">•</span>
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-amber-500" />
        <span className="font-medium text-foreground">{stats['on-hold']}</span>
        <span>On Hold</span>
      </div>
      <span className="text-border">•</span>
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-gray-500" />
        <span className="font-medium text-foreground">{stats.pending}</span>
        <span>Pending</span>
      </div>
    </div>
  );
}
