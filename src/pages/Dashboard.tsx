import { useEffect } from 'react';

export default function Dashboard() {
  useEffect(() => {
    document.title = 'Dashboard - FreelanceFlow';
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-heading font-semibold text-foreground mb-4">
        Dashboard
      </h1>
      <p className="text-muted-foreground">
        Welcome to FreelanceFlow. Your overview page will appear here.
      </p>
    </div>
  );
}
