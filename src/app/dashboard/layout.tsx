'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import TopHeader from '@/components/TopHeader';
import { useStore } from '@/context/StoreContext';
import { DashboardShellSkeleton } from '@/components/PageSkeletons';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, isHydrated } = useStore();
  const router = useRouter();

  useEffect(() => {
    if (isHydrated && !user) {
      router.replace('/login');
    }
  }, [isHydrated, user, router]);

  // Show content-shaped shell skeleton while hydrating or redirecting to login
  if (!isHydrated || !user) {
    return <DashboardShellSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background font-body-md text-on-surface overflow-x-hidden w-full">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <TopHeader onMenuClick={() => setIsSidebarOpen(true)} />
      <main className="md:pl-72 pt-20 min-h-screen bg-background w-full">
        {children}
      </main>
      
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
