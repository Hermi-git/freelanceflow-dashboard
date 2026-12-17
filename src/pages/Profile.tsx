import { useEffect } from 'react';

export default function Profile() {
  useEffect(() => {
    document.title = 'Profile - FreelanceFlow';
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-heading font-semibold text-foreground mb-4">
        Profile Settings
      </h1>
      <p className="text-muted-foreground">
        Your profile settings will appear here.
      </p>
    </div>
  );
}
