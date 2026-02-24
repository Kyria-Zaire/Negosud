'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { token, isReady } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) return;
    const isLogin = pathname === '/login';
    if (!isLogin && !token) {
      router.replace('/login');
    }
  }, [isReady, token, pathname, router]);

  return <>{children}</>;
}
