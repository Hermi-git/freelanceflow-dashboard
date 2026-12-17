// Summary metrics interface
export interface SummaryMetric {
  id: string;
  label: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon: string;
  color: 'primary' | 'accent' | 'warning' | 'info';
}

// Recent activity interface
export interface Activity {
  id: string;
  type: 'project' | 'payment' | 'task' | 'contract';
  title: string;
  description: string;
  timestamp: Date;
  icon: string;
  read?: boolean;
}

// Summary metrics mock data
export const summaryMetrics: SummaryMetric[] = [
  {
    id: 'total-projects',
    label: 'Total Projects',
    value: 12,
    change: { value: 2, type: 'increase' },
    icon: 'FolderOpen',
    color: 'primary',
  },
  {
    id: 'total-earnings',
    label: 'Total Earnings',
    value: '$45,230',
    change: { value: 15.3, type: 'increase' },
    icon: 'CurrencyDollar',
    color: 'accent',
  },
  {
    id: 'tasks-due',
    label: 'Tasks Due',
    value: 8,
    change: { value: 3, type: 'increase' },
    icon: 'CheckCircle',
    color: 'warning',
  },
  {
    id: 'active-freelancers',
    label: 'Active Freelancers',
    value: 7,
    icon: 'Users',
    color: 'info',
  },
];

// Recent activities mock data
export const recentActivities: Activity[] = [
  {
    id: '1',
    type: 'project',
    title: 'New Project Started',
    description: 'Website Redesign for TechCorp',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    icon: 'FolderOpen',
    read: false,
  },
  {
    id: '2',
    type: 'payment',
    title: 'Payment Received',
    description: '$2,500 from ABC Corp',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    icon: 'CurrencyDollar',
    read: false,
  },
  {
    id: '3',
    type: 'task',
    title: 'Task Completed',
    description: 'Logo design delivered to StartupXYZ',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    icon: 'CheckCircle',
    read: true,
  },
  {
    id: '4',
    type: 'contract',
    title: 'Contract Signed',
    description: 'Mobile App Development agreement finalized',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    icon: 'FileText',
    read: true,
  },
  {
    id: '5',
    type: 'project',
    title: 'Project Milestone Reached',
    description: 'E-commerce Platform - Phase 1 completed',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    icon: 'FolderOpen',
    read: true,
  },
  {
    id: '6',
    type: 'payment',
    title: 'Invoice Sent',
    description: 'Invoice #1234 sent to GlobalTech Industries',
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000), // 1.5 days ago
    icon: 'FileText',
    read: true,
  },
  {
    id: '7',
    type: 'task',
    title: 'Task Assigned',
    description: 'UI/UX Design review assigned to Sarah Johnson',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000), // 2 days ago
    icon: 'Users',
    read: true,
  },
  {
    id: '8',
    type: 'project',
    title: 'Project Updated',
    description: 'Marketing Campaign - Budget revised',
    timestamp: new Date(Date.now() - 60 * 60 * 60 * 1000), // 2.5 days ago
    icon: 'FolderOpen',
    read: true,
  },
];
