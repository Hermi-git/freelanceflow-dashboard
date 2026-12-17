interface StatusBadgeProps {
  status: 'active' | 'completed' | 'on-hold' | 'pending';
  size?: 'sm' | 'md' | 'lg';
}

const statusStyles = {
  active: 'bg-green-100 text-green-800',
  completed: 'bg-blue-100 text-blue-800',
  'on-hold': 'bg-amber-100 text-amber-800',
  pending: 'bg-gray-100 text-gray-800',
};

const statusLabels = {
  active: 'ACTIVE',
  completed: 'COMPLETED',
  'on-hold': 'ON HOLD',
  pending: 'PENDING',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-3 py-1 text-xs',
  lg: 'px-4 py-1.5 text-sm',
};

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-medium uppercase tracking-wide ${statusStyles[status]} ${sizeStyles[size]}`}
      role="status"
      aria-label={`Status: ${statusLabels[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
