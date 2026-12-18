import { type ReactNode } from 'react';

interface MainContentProps {
  children: ReactNode;
}

export default function MainContent({ children }: MainContentProps) {
  return (
    <main
      id="main-content"
      className="flex-1 overflow-y-auto bg-background"
    >
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-7xl">
        {children}
      </div>
    </main>
  );
}
