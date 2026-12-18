import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { type MonthlyEarning } from '../../data/mockData';
import { formatChartCurrency, formatTooltipCurrency } from '../../utils/formatters';

interface MonthlyEarningsChartProps {
  data: MonthlyEarning[];
  height?: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

// Custom tooltip component
function CustomTooltip(props: CustomTooltipProps) {
  const { active, payload, label } = props;
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="text-sm font-heading font-semibold text-foreground mb-2">
          {label}
        </p>
        <p className="text-sm text-accent font-medium">
          Earnings: {formatTooltipCurrency(payload[0].value as number)}
        </p>
      </div>
    );
  }
  return null;
}

export default function MonthlyEarningsChart({ data, height = 300 }: MonthlyEarningsChartProps) {
  return (
    <div aria-label="Monthly earnings bar chart showing revenue from January to December">
      <ResponsiveContainer width="100%" height={height} minHeight={250}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#E0E7FF"
            opacity={0.3}
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: '#475569', fontSize: 12, fontFamily: 'Open Sans' }}
            axisLine={{ stroke: '#E0E7FF' }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatChartCurrency}
            tick={{ fill: '#475569', fontSize: 12, fontFamily: 'Open Sans' }}
            axisLine={{ stroke: '#E0E7FF' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F5F3FF' }} />
          <Bar
            dataKey="earnings"
            fill="#6366F1"
            radius={[4, 4, 0, 0]}
            maxBarSize={60}
          />
        </BarChart>
      </ResponsiveContainer>

      {/* Screen reader accessible data summary */}
      <div className="sr-only">
        <p>
          Monthly earnings summary: {data.map((d) => `${d.month} ${formatTooltipCurrency(d.earnings)}`).join(', ')}
        </p>
      </div>
    </div>
  );
}
