'use client';

import React from 'react';
import Link from 'next/link';
import { useVisionCraftStore } from '@/lib/store';
import { 
  Sparkles, 
  Menu, 
  ShieldCheck, 
  Cpu, 
  User, 
  Fingerprint, 
  ChevronRight,
  Sun,
  Moon,
  Box
} from 'lucide-react';

export default function Header() {
  const { 
    isSidebarOpen, 
    toggleSidebar, 
    userSession, 
    systemStatus, 
    projects, 
    activeProjectId,
    theme,
    setTheme
  } = useVisionCraftStore();

  const activeProject = projects.find((p) => p.id === activeProjectId);

  return (
    <header className="sticky top-0 z-40 w-full h-14 border-b border-[#222228] bg-[#0F0F13] px-6 flex items-center justify-between text-[#E0E0E6]">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-md hover:bg-[#1A1A22] text-slate-400 hover:text-white transition-colors"
          title="Toggle Navigation Drawer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 to-cyan-400 rounded-md flex items-center justify-center font-bold text-white shadow-lg text-sm">
            VC
          </div>
          <div className="flex items-baseline">
            <span className="font-bold tracking-tight text-lg text-white">
              VisionCraft
            </span>
            <span className="text-xs font-mono opacity-50 ml-1.5">
              v2.5.0
            </span>
          </div>
        </Link>

        {activeProject && (
          <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-[#222228] text-xs">
            <span className="text-white/40 font-medium">Active:</span>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1A1A22] border border-[#2A2A35]">
              <Box className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-semibold text-slate-200 max-w-[150px] truncate">
                {activeProject.name}
              </span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300">
                {activeProject.target}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Right System Indicators & Profile */}
      <div className="flex items-center gap-4">
        {/* Synthesis Engine Online Badge from Design HTML */}
        <div className="hidden sm:flex items-center gap-2 bg-[#1A1A22] px-3 py-1 rounded-full border border-[#2A2A35]">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-medium text-slate-200">Synthesis Engine Online</span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-1.5 rounded-md bg-[#1A1A22] hover:bg-[#2A2A35] border border-[#2A2A35] text-slate-400 hover:text-white transition-colors"
          title="Toggle Dark/Light Mode"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* User Profile / Auth State */}
        {userSession.isAuthenticated ? (
          <Link
            href="/auth"
            className="flex items-center gap-3 text-sm hover:opacity-90 transition-opacity"
          >
            <span className="opacity-60 text-xs hidden sm:inline">{userSession.name}</span>
            <div className="w-8 h-8 rounded-full bg-indigo-500 border border-[#444455] flex items-center justify-center text-xs font-bold text-white shadow-sm">
              {userSession.name.charAt(0)}
            </div>
          </Link>
        ) : (
          <Link
            href="/auth"
            className="px-3.5 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5"
          >
            <User className="w-3 h-3" />
            <span>Sign In</span>
          </Link>
        )}
      </div>
    </header>
  );
}
