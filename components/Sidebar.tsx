'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { useVisionCraftStore } from '@/lib/store';
import {
  PlusCircle,
  FolderKanban,
  Video,
  Smartphone,
  Globe,
  DollarSign,
  Settings,
  Search,
  FolderPlus,
  ChevronRight,
  ChevronDown,
  Box,
  Trash2,
  Sparkles,
  Layers,
  LayoutDashboard,
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    isSidebarOpen,
    projects,
    folders,
    activeProjectId,
    setActiveProjectId,
    createFolder,
    deleteFolder,
    deleteProject,
    clearUnfinishedDrafts
  } = useVisionCraftStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [newFolderName, setNewFolderName] = useState('');
  const [isAddingFolder, setIsAddingFolder] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'fld-1': true,
    'fld-2': true,
    'fld-3': true,
  });

  const toggleFolderExpand = (folderId: string) => {
    setExpandedFolders((prev) => ({ ...prev, [folderId]: !prev[folderId] }));
  };

  const handleAddFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFolderName.trim()) {
      createFolder(newFolderName.trim());
      setNewFolderName('');
      setIsAddingFolder(false);
    }
  };

  const handleNewApp = () => {
    setActiveProjectId(null);
    router.push('/builder');
  };

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.prompt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const mainNavItems = [
    {
      label: 'Media Studio',
      href: '/media',
      icon: Video,
      badge: '3D/2026 Engine',
      activeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    },
    {
      label: 'Preview Workbench',
      href: `/preview/${activeProjectId || 'demo'}`,
      icon: Smartphone,
      badge: 'Auto-Healing',
      activeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
    {
      label: 'Hosting & Domains',
      href: '/dashboard/hosting',
      icon: Globe,
      badge: 'SSL Subdomains',
      activeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
    },
    {
      label: 'Income & Revenue',
      href: '/dashboard/revenue',
      icon: DollarSign,
      badge: '30% Split',
      activeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    },
    {
      label: 'Settings & API Vault',
      href: '/settings',
      icon: Settings,
      activeColor: 'text-slate-200 bg-slate-800 border-slate-700',
    },
  ];

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <motion.aside
          initial={{ x: -280, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -280, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed left-0 top-14 bottom-0 z-30 w-56 bg-[#0F0F13] border-r border-[#222228] flex flex-col justify-between text-[#E0E0E6] select-none p-4 shadow-2xl"
        >
          {/* Top Primary Action: New App */}
          <div className="space-y-3 mb-4">
            <button
              onClick={handleNewApp}
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-2.5 rounded-lg text-sm font-semibold text-white shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>New App</span>
            </button>

            <Link
              href="/builder"
              className={`w-full py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-between transition-all ${
                pathname === '/builder'
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                  : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>App Builder</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </Link>
          </div>

          {/* Middle Nav & Explorer */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {/* Workspace Category */}
            <div>
              <div className="text-[10px] uppercase tracking-widest opacity-40 mb-2 px-2 font-bold">
                Workspace
              </div>
              <div className="space-y-1">
                <Link
                  href="/projects"
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                    pathname === '/projects'
                      ? 'text-indigo-400 bg-indigo-500/10 font-semibold'
                      : 'opacity-60 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <FolderKanban className="w-4 h-4" />
                  <span>Explorer</span>
                </Link>

                <Link
                  href="/media"
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                    pathname === '/media'
                      ? 'text-indigo-400 bg-indigo-500/10 font-semibold'
                      : 'opacity-60 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>Media Studio</span>
                </Link>

                <Link
                  href={`/preview/${activeProjectId || 'demo'}`}
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                    pathname.startsWith('/preview')
                      ? 'text-indigo-400 bg-indigo-500/10 font-semibold'
                      : 'opacity-60 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Workbench</span>
                </Link>
              </div>
            </div>

            <div className="h-px bg-white/5 my-3 mx-1"></div>

            {/* Systems Category */}
            <div>
              <div className="text-[10px] uppercase tracking-widest opacity-40 mb-2 px-2 font-bold">
                Systems
              </div>
              <div className="space-y-1">
                <Link
                  href="/dashboard/hosting"
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                    pathname === '/dashboard/hosting'
                      ? 'text-indigo-400 bg-indigo-500/10 font-semibold'
                      : 'opacity-60 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  <span>Hosting</span>
                </Link>

                <Link
                  href="/dashboard/revenue"
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                    pathname === '/dashboard/revenue'
                      ? 'text-indigo-400 bg-indigo-500/10 font-semibold'
                      : 'opacity-60 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Revenue</span>
                </Link>

                <Link
                  href="/settings"
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                    pathname === '/settings'
                      ? 'text-indigo-400 bg-indigo-500/10 font-semibold'
                      : 'opacity-60 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>API Vault</span>
                </Link>
              </div>
            </div>

            {/* Quick Search & Folder Tree */}
            <div className="pt-2">
              <div className="relative mb-2">
                <Search className="w-3 h-3 absolute left-2.5 top-2.5 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter apps..."
                  className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-md pl-7 pr-2 py-1 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-0.5 max-h-36 overflow-y-auto text-xs">
                {filteredProjects.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setActiveProjectId(p.id);
                      router.push(`/preview/${p.id}`);
                    }}
                    className={`flex items-center justify-between px-2 py-1 rounded cursor-pointer transition-colors ${
                      activeProjectId === p.id
                        ? 'bg-indigo-500/20 text-indigo-300 font-semibold'
                        : 'opacity-60 hover:opacity-100 hover:bg-white/5'
                    }`}
                  >
                    <span className="truncate max-w-[130px]">{p.name}</span>
                    <span className="text-[9px] uppercase font-mono px-1 py-0.2 rounded bg-white/10 opacity-70">
                      {p.target.slice(0, 3)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Footer Section: Monthly Net Widget from Design HTML */}
          <div className="mt-auto pt-4 border-t border-[#222228] space-y-3">
            <div className="bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 p-3 rounded-lg border border-emerald-500/20">
              <div className="text-[10px] text-emerald-400 font-bold uppercase">Monthly Net (70%)</div>
              <div className="text-lg font-mono text-white">$12,450.00</div>
            </div>

            <div className="flex items-center justify-between text-[10px] opacity-40 px-1">
              <Link href="/privacy" className="hover:opacity-100 transition-opacity">Privacy</Link>
              <span>•</span>
              <Link href="/terms" className="hover:opacity-100 transition-opacity">Terms</Link>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
