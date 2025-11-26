import BottomNav from '@/components/layout/BottomNav';
import { FloatingOrb } from '@/components/layout/FloatingOrb';
import type { ReactNode } from 'react';

export default function AppLayout({ children }: { children: ReactNode }) {
  // A simplified layout. The new ModuleScreen handles most of the structure.
  return (
    <>
      {children}
      <FloatingOrb themeId="home" />
      <BottomNav />
    </>
  );
}
