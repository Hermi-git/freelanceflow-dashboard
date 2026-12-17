import { useEffect } from 'react';

export default function Projects() {
  useEffect(() => {
    document.title = 'Projects - FreelanceFlow';
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-heading font-semibold text-foreground mb-4">
        Projects
      </h1>
      <p className="text-muted-foreground">
        Your project management interface will appear here.
      </p>
    </div>
  );
}
