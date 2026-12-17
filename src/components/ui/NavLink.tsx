import { Link, useLocation } from 'react-router-dom';
import { type Icon } from '@phosphor-icons/react';

interface NavLinkProps {
  to: string;
  icon: Icon;
  label: string;
  onClick?: () => void;
}

export default function NavLink({ to, icon: Icon, label, onClick }: NavLinkProps) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`
        flex items-center gap-3 px-4 py-3 rounded-lg
        transition-all duration-200
        min-h-[44px]
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
        ${
          isActive
            ? 'bg-primary/10 text-primary border-l-[3px] border-primary font-medium'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }
      `}
    >
      <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
      <span className="font-sans">{label}</span>
    </Link>
  );
}
