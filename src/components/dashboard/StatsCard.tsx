import { type ReactNode } from 'react';
import { ArrowUp, ArrowDown } from '@phosphor-icons/react';

interface StatsCardProps {
  label: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon: ReactNode;
  colorScheme: 'primary' | 'accent' | 'warning' | 'info';
}

const colorClasses = {
  primary: 'bg-primary/10 text-primary',
  accent: 'bg-accent/10 text-accent',
  warning: 'bg-orange-100 text-orange-600',
  info: 'bg-blue-100 text-blue-600',
};

export default function StatsCard({ label, value, change, icon, colorScheme }: StatsCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${colorClasses[colorScheme]}`}>
          {icon}
        </div>
        {change && (
          <div
            className={`flex items-center gap-1 text-xs font-medium ${
              change.type === 'increase' ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {change.type === 'increase' ? (
              <ArrowUp size={14} weight="bold" />
            ) : (
              <ArrowDown size={14} weight="bold" />
            )}
            <span>{typeof change.value === 'number' && change.value % 1 !== 0 ? change.value.toFixed(1) : change.value}%</span>
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
          {value}
        </p>
        <p className="text-xs sm:text-sm text-muted-foreground font-sans">
          {label}
        </p>
      </div>
    </div>
  );
}
