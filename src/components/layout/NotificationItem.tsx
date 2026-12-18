import { type Activity } from '../../data/mockData';
import { formatRelativeTime } from '../../utils/formatters';
import {
  FolderOpen,
  CurrencyDollar,
  CheckCircle,
  FileText,
  Users,
} from '@phosphor-icons/react';

interface NotificationItemProps {
  activity: Activity;
  onMarkAsRead?: (id: string) => void;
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

export default function NotificationItem({ activity, onMarkAsRead }: NotificationItemProps) {
  const IconComponent = iconMap[activity.icon as keyof typeof iconMap];
  const colorClass = activityColors[activity.type];
  const isUnread = activity.read === false;

  const handleClick = () => {
    if (isUnread && onMarkAsRead) {
      onMarkAsRead(activity.id);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`w-full text-left flex items-start gap-3 p-3 hover:bg-muted/50 transition-colors border-b border-border last:border-b-0 relative ${
        isUnread ? 'bg-primary/5' : ''
      }`}
      role="menuitem"
    >
      {/* Unread indicator */}
      {isUnread && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r" />
      )}

      {/* Icon */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass}`}>
        {IconComponent && <IconComponent size={16} weight="bold" />}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pl-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className={`text-sm font-medium text-foreground ${isUnread ? 'font-semibold' : ''}`}>
            {activity.title}
          </p>
          {isUnread && (
            <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />
          )}
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-1">
          {activity.description}
        </p>
        <p className="text-[10px] text-muted-foreground">
          {formatRelativeTime(activity.timestamp)}
        </p>
      </div>
    </button>
  );
}
