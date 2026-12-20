'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/components/shared/AuthProvider';

export function MobileLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <div className="mobile-layout">
        <main className="mobile-main">{children}</main>
        <nav className="mobile-bottom-nav">
          {/* BottomNav component */}
        </nav>
      </div>
    </AuthProvider>
  );
}
