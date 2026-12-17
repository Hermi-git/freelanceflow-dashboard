import { CurrencyDollar, Calendar } from '@phosphor-icons/react';
import StatusBadge from '../ui/StatusBadge';
import ProgressBar from '../ui/ProgressBar';
import { formatCurrency, formatDate, getDeadlineStatus } from '../../utils/formatters';
import { type Project } from '../../data/mockData';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const deadlineStatus = getDeadlineStatus(project.deadline);
  // Only show urgency indicators for non-completed projects
  const isUrgent = project.status !== 'completed' && (deadlineStatus === 'overdue' || deadlineStatus === 'today');

  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Header with name and status */}
      <div className="flex items-start justify-between mb-3 gap-3">
        <h3 className="text-base font-heading font-semibold text-foreground leading-tight flex-1">
          {project.name}
        </h3>
        <StatusBadge status={project.status} size="sm" />
      </div>

      {/* Client */}
      <p className="text-sm text-muted-foreground mb-4">
        Client: <span className="text-foreground font-medium">{project.client}</span>
      </p>

      {/* Progress bar */}
      <div className="mb-4">
        <ProgressBar progress={project.progress} showLabel size="sm" />
      </div>

      {/* Budget and deadline */}
      <div className="flex items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <CurrencyDollar size={16} weight="bold" className="text-accent" />
          <span className="font-medium">{formatCurrency(project.budget)}</span>
        </div>
        <div className={`flex items-center gap-1.5 ${isUrgent ? 'text-red-600' : 'text-muted-foreground'}`}>
          <Calendar size={16} weight="bold" className={isUrgent ? 'text-red-600' : 'text-primary'} />
          <span className="font-medium">{formatDate(project.deadline)}</span>
        </div>
      </div>

      {/* Freelancers (optional) */}
      {project.freelancers.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Team: {project.freelancers.join(', ')}
          </p>
        </div>
      )}
    </div>
  );
}
