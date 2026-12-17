import { useEffect } from 'react';
import {
  FolderOpen,
  CurrencyDollar,
  CheckCircle,
  Users,
} from '@phosphor-icons/react';
import StatsCard from '../components/dashboard/StatsCard';
import ActivityList from '../components/dashboard/ActivityList';
import SectionCard from '../components/ui/SectionCard';
import { summaryMetrics, recentActivities } from '../data/mockData';

export default function Dashboard() {
  useEffect(() => {
    document.title = 'Dashboard - FreelanceFlow';
  }, []);

  // Icon mapping for stats cards
  const iconMap = {
    FolderOpen: <FolderOpen size={24} weight="bold" />,
    CurrencyDollar: <CurrencyDollar size={24} weight="bold" />,
    CheckCircle: <CheckCircle size={24} weight="bold" />,
    Users: <Users size={24} weight="bold" />,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-heading font-semibold text-foreground mb-2">
          Dashboard Overview
        </h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your freelance business.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryMetrics.map((metric) => (
          <StatsCard
            key={metric.id}
            label={metric.label}
            value={metric.value}
            change={metric.change}
            icon={iconMap[metric.icon as keyof typeof iconMap]}
            colorScheme={metric.color}
          />
        ))}
      </div>

      {/* Recent Activity Section */}
      <SectionCard title="Recent Activity">
        <ActivityList activities={recentActivities} limit={8} />
      </SectionCard>
    </div>
  );
}
