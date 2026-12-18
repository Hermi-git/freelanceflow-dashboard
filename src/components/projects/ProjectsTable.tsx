import { useState } from 'react';
import { ArrowUp, ArrowDown, Eye } from '@phosphor-icons/react';
import StatusBadge from '../ui/StatusBadge';
import ProgressBar from '../ui/ProgressBar';
import { formatCurrency, formatDate, getDeadlineStatus } from '../../utils/formatters';
import { type Project } from '../../data/mockData';

interface ProjectsTableProps {
  projects: Project[];
}

type SortField = 'name' | 'deadline';
type SortOrder = 'asc' | 'desc';

interface SortIconProps {
  field: SortField;
  currentField: SortField;
  currentOrder: SortOrder;
}

function SortIcon({ field, currentField, currentOrder }: SortIconProps) {
  if (currentField !== field) return null;
  return currentOrder === 'asc' ? (
    <ArrowUp size={14} weight="bold" />
  ) : (
    <ArrowDown size={14} weight="bold" />
  );
}

export default function ProjectsTable({ projects }: ProjectsTableProps) {
  const [sortField, setSortField] = useState<SortField>('deadline');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedProjects = [...projects].sort((a, b) => {
    let comparison = 0;
    
    if (sortField === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else if (sortField === 'deadline') {
      comparison = a.deadline.getTime() - b.deadline.getTime();
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return (
    <div className="overflow-x-auto -mx-6 px-6">
      <table className="w-full min-w-[800px]">
        <thead>
          <tr className="border-b-2 border-border">
            <th
              className="text-left py-3 px-4 font-heading font-semibold text-sm text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => handleSort('name')}
            >
              <div className="flex items-center gap-2">
                Project Name
                <SortIcon field="name" currentField={sortField} currentOrder={sortOrder} />
              </div>
            </th>
            <th className="text-left py-3 px-4 font-heading font-semibold text-sm text-foreground">
              Client
            </th>
            <th className="text-left py-3 px-4 font-heading font-semibold text-sm text-foreground">
              Status
            </th>
            <th
              className="text-left py-3 px-4 font-heading font-semibold text-sm text-foreground cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => handleSort('deadline')}
            >
              <div className="flex items-center gap-2">
                Deadline
                <SortIcon field="deadline" currentField={sortField} currentOrder={sortOrder} />
              </div>
            </th>
            <th className="text-left py-3 px-4 font-heading font-semibold text-sm text-foreground">
              Budget
            </th>
            <th className="text-left py-3 px-4 font-heading font-semibold text-sm text-foreground">
              Progress
            </th>
            <th className="text-center py-3 px-4 font-heading font-semibold text-sm text-foreground">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedProjects.map((project) => {
            const deadlineStatus = getDeadlineStatus(project.deadline);
            // Only show urgency indicators for non-completed projects
            const isUrgent = project.status !== 'completed' && (deadlineStatus === 'overdue' || deadlineStatus === 'today');
            
            return (
              <tr
                key={project.id}
                className="border-b border-border hover:bg-muted/30 transition-colors"
              >
                <td className="py-4 px-4">
                  <div>
                    <div className="font-medium text-foreground text-sm">
                      {project.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {project.description.length > 50 
                        ? `${project.description.substring(0, 50)}...` 
                        : project.description}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-foreground">
                  {project.client}
                </td>
                <td className="py-4 px-4">
                  <StatusBadge status={project.status} size="sm" />
                </td>
                <td className="py-4 px-4">
                  <span className={`text-sm font-medium ${isUrgent ? 'text-red-600' : 'text-foreground'}`}>
                    {formatDate(project.deadline)}
                  </span>
                  {isUrgent && (
                    <div className="text-xs text-red-600 mt-0.5">
                      {deadlineStatus === 'overdue' ? 'Overdue' : 'Due today'}
                    </div>
                  )}
                </td>
                <td className="py-4 px-4 text-sm text-foreground font-medium">
                  {formatCurrency(project.budget)}
                </td>
                <td className="py-4 px-4">
                  <div className="min-w-[120px]">
                    <ProgressBar progress={project.progress} showLabel size="sm" />
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      className="p-2 hover:bg-muted rounded-lg transition-colors text-primary"
                      aria-label={`View ${project.name} details`}
                      title="View details"
                      onClick={() => console.log('View project:', project.id)}
                    >
                      <Eye size={18} weight="bold" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
