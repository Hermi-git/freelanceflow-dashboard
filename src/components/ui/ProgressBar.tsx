interface ProgressBarProps {
  progress: number; // 0-100
  color?: 'primary' | 'accent' | 'warning';
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const colorStyles = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  warning: 'bg-orange-500',
};

const heightStyles = {
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
};

export default function ProgressBar({ 
  progress, 
  color = 'primary', 
  showLabel = false,
  size = 'md' 
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="flex items-center gap-3">
      <div className={`flex-1 bg-muted rounded-full overflow-hidden ${heightStyles[size]}`}>
        <div
          className={`${heightStyles[size]} ${colorStyles[color]} transition-all duration-300 ease-out rounded-full`}
          style={{ width: `${clampedProgress}%` }}
          role="progressbar"
          aria-valuenow={clampedProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progress: ${clampedProgress}%`}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-muted-foreground min-w-[3ch] text-right">
          {clampedProgress}%
        </span>
      )}
    </div>
  );
}
