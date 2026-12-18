import { useEffect } from 'react';
import {
  FolderOpen,
  CurrencyDollar,
  CheckCircle,
  Users,
} from '@phosphor-icons/react';
import StatsCard from '../components/dashboard/StatsCard';
import ActivityList from '../components/dashboard/ActivityList';
import MonthlyEarningsChart from '../components/dashboard/MonthlyEarningsChart';
import TaskTypePieChart from '../components/dashboard/TaskTypePieChart';
import SectionCard from '../components/ui/SectionCard';
import ChartCard from '../components/ui/ChartCard';
import { summaryMetrics, recentActivities, monthlyEarnings, taskTypeDistribution } from '../data/mockData';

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
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-heading font-semibold text-foreground mb-2">
          Dashboard Overview
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Welcome back! Here's what's happening with your freelance business.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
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

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Monthly Earnings Chart */}
        <ChartCard
          title="Monthly Earnings"
          subtitle="Revenue trends over the past 12 months"
        >
          <MonthlyEarningsChart data={monthlyEarnings} />
        </ChartCard>

        {/* Task Type Distribution Chart */}
        <ChartCard
          title="Task Distribution"
          subtitle="Breakdown of work by category"
        >
          <TaskTypePieChart data={taskTypeDistribution} />
        </ChartCard>
      </div>

      {/* Recent Activity Section */}
      <SectionCard title="Recent Activity">
        <ActivityList activities={recentActivities} limit={8} />
      </SectionCard>
    </div>
  );
}
