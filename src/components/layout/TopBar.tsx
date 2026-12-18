import { useLocation } from 'react-router-dom';
import { List, User } from '@phosphor-icons/react';
import NotificationDropdown from './NotificationDropdown';

interface TopBarProps {
  onMenuClick: () => void;
}

const routeTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/projects': 'Projects',
  '/profile': 'Profile Settings',
};

export default function TopBar({ onMenuClick }: TopBarProps) {
  const location = useLocation();
  const pageTitle = routeTitles[location.pathname] || 'FreelanceFlow';

  return (
    <header className="h-topbar bg-card border-b border-border shadow-sm z-10 sticky top-0">
      <div className="flex items-center justify-between h-full px-6">
        {/* Left: Hamburger menu (mobile only) */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Open navigation menu"
          aria-expanded="false"
        >
          <List size={24} weight="bold" />
        </button>

        {/* Center: Page title */}
        <h1 className="text-lg sm:text-xl lg:text-2xl font-heading font-semibold text-foreground truncate px-2">
          {pageTitle}
        </h1>

        {/* Right: Notifications and User */}
        <div className="flex items-center gap-3">
          {/* Notification Dropdown */}
          <NotificationDropdown />
          
          {/* User avatar placeholder */}
          <button
            className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
            aria-label="User menu"
          >
            <User size={20} weight="bold" className="text-primary" />
          </button>
        </div>
      </div>
    </header>
  );
}
