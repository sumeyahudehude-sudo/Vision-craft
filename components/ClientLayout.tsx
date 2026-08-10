'use client';

import React, { useSyncExternalStore } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useVisionCraftStore } from '@/lib/store';

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { isSidebarOpen, theme } = useVisionCraftStore();
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"></div>
          <span className="font-mono text-sm text-slate-400">Loading VisionCraft Engine...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
      theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-900 text-slate-100'
    }`}>
      <Header />
      <div className="flex relative">
        <Sidebar />
        <main
          className={`flex-1 min-h-[calc(100vh-4rem)] transition-all duration-300 ${
            isSidebarOpen ? 'md:ml-72' : 'ml-0'
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
