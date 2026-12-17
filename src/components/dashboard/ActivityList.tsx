import { type Activity } from '../../data/mockData';
import { formatRelativeTime } from '../../utils/formatters';
import {
  FolderOpen,
  CurrencyDollar,
  CheckCircle,
  FileText,
  Users,
} from '@phosphor-icons/react';

interface ActivityListProps {
  activities: Activity[];
  limit?: number;
}

const iconMap = {
  FolderOpen,
  CurrencyDollar,
  CheckCircle,
  FileText,
  Users,
};

const activityColors = {
  project: 'bg-primary/10 text-primary',
  payment: 'bg-accent/10 text-accent',
  task: 'bg-orange-100 text-orange-600',
  contract: 'bg-blue-100 text-blue-600',
};

export default function ActivityList({ activities, limit }: ActivityListProps) {
  const displayedActivities = limit ? activities.slice(0, limit) : activities;

  if (activities.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No recent activities</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div className="max-h-[400px] overflow-y-auto">
        {displayedActivities.map((activity) => {
          const IconComponent = iconMap[activity.icon as keyof typeof iconMap];
          const colorClass = activityColors[activity.type];

          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors duration-200 cursor-pointer"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                {IconComponent && <IconComponent size={20} weight="bold" />}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground mb-1">
                  {activity.title}
                </p>
                <p className="text-sm text-muted-foreground truncate">
                  {activity.description}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatRelativeTime(activity.timestamp)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      
      {limit && activities.length > limit && (
        <div className="pt-4 border-t border-border">
          <button className="text-sm text-primary hover:text-primary-dark font-medium transition-colors">
            View all activities →
          </button>
        </div>
      )}
    </div>
  );
}
