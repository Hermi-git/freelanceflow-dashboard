import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { type TaskTypeData } from '../../data/mockData';

interface TaskTypePieChartProps {
  data: TaskTypeData[];
  height?: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: TaskTypeData }>;
}

// Custom tooltip component
function CustomTooltip(props: CustomTooltipProps) {
  const { active, payload } = props;
  if (active && payload && payload.length) {
    const data = payload[0].payload as TaskTypeData;
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="text-sm font-heading font-semibold text-foreground mb-1">
          {data.name}
        </p>
        <p className="text-sm text-muted-foreground">
          {data.value}% of tasks
        </p>
      </div>
    );
  }
  return null;
}

// Custom label to show percentage on pie segments
function renderLabel(props: { name?: string; value?: number; percent?: number }) {
  return `${props.value}%`;
}

export default function TaskTypePieChart({ data, height = 300 }: TaskTypePieChartProps) {
  return (
    <div aria-label="Task type distribution pie chart showing percentage breakdown by category">
      <ResponsiveContainer width="100%" height={height} minHeight={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderLabel}
            outerRadius={90}
            fill="#8884d8"
            dataKey="value"
            stroke="#FFFFFF"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value) => (
              <span className="text-sm text-foreground font-sans">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Screen reader accessible data summary */}
      <div className="sr-only">
        <p>
          Task type distribution: {data.map((d) => `${d.name} ${d.value}%`).join(', ')}
        </p>
      </div>
    </div>
  );
}
