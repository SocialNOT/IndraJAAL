import type { ReactNode } from 'react';

export default function AppLayout({ children }: { children: ReactNode }) {
  // This layout is now simplified as page.tsx will handle the main structure
  return <>{children}</>;
}
