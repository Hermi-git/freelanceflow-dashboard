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

// Project interface
export interface Project {
  id: string;
  name: string;
  client: string;
  status: 'active' | 'completed' | 'on-hold' | 'pending';
  deadline: Date;
  budget: number;
  progress: number; // 0-100
  freelancers: string[]; // array of freelancer names
  priority: 'low' | 'medium' | 'high';
  description: string;
}

// Projects mock data
export const projects: Project[] = [
  {
    id: 'proj-001',
    name: 'Website Redesign',
    client: 'TechCorp Inc.',
    status: 'active',
    deadline: new Date('2026-02-20'),
    budget: 15000,
    progress: 65,
    freelancers: ['John Doe', 'Jane Smith'],
    priority: 'high',
    description: 'Complete overhaul of corporate website with modern design',
  },
  {
    id: 'proj-002',
    name: 'Mobile App Development',
    client: 'StartupXYZ',
    status: 'active',
    deadline: new Date('2026-03-15'),
    budget: 45000,
    progress: 30,
    freelancers: ['Mike Johnson'],
    priority: 'high',
    description: 'iOS and Android app for social networking',
  },
  {
    id: 'proj-003',
    name: 'Brand Identity Package',
    client: 'GreenLeaf Organics',
    status: 'completed',
    deadline: new Date('2025-12-10'),
    budget: 8500,
    progress: 100,
    freelancers: ['Sarah Williams', 'Tom Chen'],
    priority: 'medium',
    description: 'Logo, brand guidelines, and marketing collateral',
  },
  {
    id: 'proj-004',
    name: 'E-commerce Platform',
    client: 'Fashion Forward',
    status: 'active',
    deadline: new Date('2026-04-30'),
    budget: 38000,
    progress: 45,
    freelancers: ['Alex Rivera', 'Jordan Lee', 'Sam Park'],
    priority: 'high',
    description: 'Full-featured online store with inventory management',
  },
  {
    id: 'proj-005',
    name: 'Marketing Campaign',
    client: 'GlobalTech Industries',
    status: 'active',
    deadline: new Date('2026-01-25'),
    budget: 12000,
    progress: 80,
    freelancers: ['Emma Davis'],
    priority: 'medium',
    description: 'Multi-channel digital marketing campaign for product launch',
  },
  {
    id: 'proj-006',
    name: 'CRM Integration',
    client: 'ABC Corp',
    status: 'on-hold',
    deadline: new Date('2026-03-01'),
    budget: 22000,
    progress: 20,
    freelancers: ['Chris Martinez'],
    priority: 'low',
    description: 'Custom Salesforce integration and data migration',
  },
  {
    id: 'proj-007',
    name: 'Video Production',
    client: 'BlueSky Media',
    status: 'completed',
    deadline: new Date('2025-11-20'),
    budget: 18000,
    progress: 100,
    freelancers: ['Taylor Brown', 'Jordan White'],
    priority: 'medium',
    description: 'Corporate video series for training and onboarding',
  },
  {
    id: 'proj-008',
    name: 'API Development',
    client: 'DataFlow Solutions',
    status: 'active',
    deadline: new Date('2026-02-10'),
    budget: 28000,
    progress: 55,
    freelancers: ['Morgan Kim', 'Casey Lopez'],
    priority: 'high',
    description: 'RESTful API with authentication and rate limiting',
  },
  {
    id: 'proj-009',
    name: 'UI/UX Audit',
    client: 'TechStart Inc.',
    status: 'pending',
    deadline: new Date('2026-01-30'),
    budget: 5500,
    progress: 0,
    freelancers: [],
    priority: 'low',
    description: 'Comprehensive usability assessment and recommendations',
  },
  {
    id: 'proj-010',
    name: 'Database Migration',
    client: 'CloudSync Pro',
    status: 'active',
    deadline: new Date('2026-02-28'),
    budget: 32000,
    progress: 70,
    freelancers: ['Riley Anderson', 'Avery Taylor'],
    priority: 'high',
    description: 'Migration from MySQL to PostgreSQL with zero downtime',
  },
  {
    id: 'proj-011',
    name: 'Content Management System',
    client: 'PublishHub',
    status: 'completed',
    deadline: new Date('2025-12-05'),
    budget: 25000,
    progress: 100,
    freelancers: ['Jamie Clark', 'Drew Harris'],
    priority: 'medium',
    description: 'Custom CMS with workflow and versioning',
  },
  {
    id: 'proj-012',
    name: 'Mobile Game Design',
    client: 'GameOn Studios',
    status: 'active',
    deadline: new Date('2026-05-15'),
    budget: 42000,
    progress: 25,
    freelancers: ['Quinn Roberts', 'Skylar Moore'],
    priority: 'medium',
    description: 'Casual puzzle game with in-app purchases',
  },
  {
    id: 'proj-013',
    name: 'SEO Optimization',
    client: 'GrowthMark',
    status: 'pending',
    deadline: new Date('2026-02-05'),
    budget: 4500,
    progress: 0,
    freelancers: [],
    priority: 'low',
    description: 'Technical SEO audit and on-page optimization',
  },
  {
    id: 'proj-014',
    name: 'Data Visualization Dashboard',
    client: 'Analytics Plus',
    status: 'active',
    deadline: new Date('2026-03-20'),
    budget: 19500,
    progress: 50,
    freelancers: ['Reese Walker', 'Blake Young'],
    priority: 'medium',
    description: 'Interactive dashboard with real-time metrics',
  },
  {
    id: 'proj-015',
    name: 'Chatbot Development',
    client: 'SupportAI',
    status: 'on-hold',
    deadline: new Date('2026-04-10'),
    budget: 16000,
    progress: 15,
    freelancers: ['Cameron Scott'],
    priority: 'low',
    description: 'AI-powered customer support chatbot with NLP',
  },
];

// User profile interface
export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  joinedDate: Date;
  phone?: string;
  company?: string;
  role?: string;
}

// Current user mock data
export const currentUser: UserProfile = {
  id: 'user-001',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  joinedDate: new Date('2024-01-15'),
  phone: '+1 (555) 123-4567',
  company: 'FreelanceFlow LLC',
  role: 'Business Owner',
};

// Monthly earnings data
export interface MonthlyEarning {
  month: string;
  earnings: number;
  expenses?: number;
}

export const monthlyEarnings: MonthlyEarning[] = [
  { month: 'Jan', earnings: 8500, expenses: 3200 },
  { month: 'Feb', earnings: 9200, expenses: 3500 },
  { month: 'Mar', earnings: 7800, expenses: 2900 },
  { month: 'Apr', earnings: 10500, expenses: 4100 },
  { month: 'May', earnings: 9800, expenses: 3700 },
  { month: 'Jun', earnings: 11200, expenses: 4300 },
  { month: 'Jul', earnings: 8900, expenses: 3400 },
  { month: 'Aug', earnings: 10800, expenses: 4200 },
  { month: 'Sep', earnings: 9500, expenses: 3600 },
  { month: 'Oct', earnings: 11000, expenses: 4500 },
  { month: 'Nov', earnings: 10200, expenses: 3900 },
  { month: 'Dec', earnings: 12000, expenses: 4800 },
];

// Task type distribution
export interface TaskTypeData {
  name: string;
  value: number;
  color: string;
}

export const taskTypeDistribution: TaskTypeData[] = [
  { name: 'Design', value: 35, color: '#6366F1' },      // Primary
  { name: 'Development', value: 45, color: '#059669' }, // Accent
  { name: 'Marketing', value: 15, color: '#F59E0B' },   // Warning
  { name: 'Consulting', value: 5, color: '#8B5CF6' },   // Purple
];

// Notification utility functions
export function getRecentNotifications(count: number = 3): Activity[] {
  return [...recentActivities] // Copy to avoid mutation
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, count);
}

export function getUnreadCount(): number {
  return recentActivities.filter(activity => activity.read === false).length;
}



