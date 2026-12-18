import { type ReactNode } from 'react';

interface SectionCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function SectionCard({ title, children, className = '' }: SectionCardProps) {
  return (
    <div className={`bg-card border border-border rounded-xl shadow-sm ${className}`}>
      {title && (
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-border">
          <h2 className="text-base sm:text-lg font-heading font-semibold text-foreground">
            {title}
          </h2>
        </div>
      )}
      <div className={title ? 'p-4 sm:p-6' : ''}>
        {children}
      </div>
    </div>
  );
}
