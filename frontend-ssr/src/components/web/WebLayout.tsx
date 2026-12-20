'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/components/shared/AuthProvider';

export function WebLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <div className="web-layout">
        <main className="web-main">{children}</main>
      </div>
    </AuthProvider>
  );
}
