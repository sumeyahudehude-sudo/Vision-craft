'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useVisionCraftStore, Project } from '@/lib/store';
import { 
  FolderKanban, 
  FolderPlus, 
  Trash2, 
  ShieldAlert, 
  RefreshCw, 
  Box, 
  Layers, 
  CheckCircle2, 
  Plus, 
  Sparkles, 
  Search,
  ArrowUpRight,
  AlertTriangle
} from 'lucide-react';

export default function ProjectsPage() {
  const router = useRouter();
  const { 
    projects, 
    folders, 
    createFolder, 
    deleteFolder, 
    deleteProject, 
    clearUnfinishedDrafts, 
    updateProject,
    setActiveProjectId
  } = useVisionCraftStore();

  const [newFolderName, setNewFolderName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [upgradeNotification, setUpgradeNotification] = useState<string | null>(null);

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFolderName.trim()) {
      createFolder(newFolderName.trim());
      setNewFolderName('');
    }
  };

  const handle1ClickUpgrade = (project: Project) => {
    updateProject(project.id, {
      version: '2.5.0-Upgraded',
      needsUpgradeWarning: false,
      banishmentWarningDate: undefined,
      lastUpdated: new Date().toISOString(),
    });

    setUpgradeNotification(`Successfully upgraded "${project.name}" to VisionCraft v2.5 Engine & cleared store banishment warnings!`);
    setTimeout(() => setUpgradeNotification(null), 4000);
  };

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.prompt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const drafts = filtered.filter((p) => p.isDraft || p.status === 'draft');
  const published = filtered.filter((p) => !p.isDraft && p.status === 'published');
  const warningProjects = projects.filter((p) => p.needsUpgradeWarning);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-2">
            <FolderKanban className="w-3.5 h-3.5" />
            <span>Repository & Compliance Management</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Project Repository & Store Compliance Workspace
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Organize project folders, purge abandoned drafts, and upgrade VisionCraft apps before store banishment deadlines.
          </p>
        </div>

        <button
          onClick={clearUnfinishedDrafts}
          className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear Unfinished Drafts</span>
        </button>
      </div>

      {/* Pre-Banishment Compliance Reminder Banner */}
      {warningProjects.length > 0 && (
        <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/30 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-base font-bold text-amber-300">
                  Pre-Banishment Compliance Warning Active ({warningProjects.length} App)
                </h3>
                <p className="text-xs text-amber-200/80 mt-0.5">
                  Google Play & App Store policies require API Level 34 runtime upgrades. Upgrade now with 1 click to prevent store removal.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {warningProjects.map((p) => (
              <div key={p.id} className="p-4 rounded-2xl bg-slate-950 border border-amber-500/20 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{p.name}</div>
                  <div className="text-slate-400 text-[11px]">
                    Current Version: {p.version} • Store Deprecation Target: {p.banishmentWarningDate ? new Date(p.banishmentWarningDate).toLocaleDateString() : 'Imminent'}
                  </div>
                </div>

                <button
                  onClick={() => handle1ClickUpgrade(p)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs hover:scale-105 transition-transform flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>1-Click Rebuild & Upgrade</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {upgradeNotification && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{upgradeNotification}</span>
        </div>
      )}

      {/* Folder Manager & Search Section */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <FolderKanban className="w-4 h-4 text-indigo-400" />
            <span>Folder Directory Manager</span>
          </div>

          <form onSubmit={handleCreateFolder} className="flex gap-2">
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="New Folder Name..."
              className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all flex items-center gap-1.5"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Create Folder</span>
            </button>
          </form>
        </div>

        {/* Folder List Chips */}
        <div className="flex flex-wrap gap-3">
          {folders.map((f) => (
            <div key={f.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3 text-xs">
              <span className="font-bold text-indigo-300">{f.name}</span>
              <button
                onClick={() => deleteFolder(f.id)}
                className="text-slate-500 hover:text-red-400 transition-colors"
                title="Delete Folder"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Published & Draft Project Lists */}
      <div className="space-y-6">
        <h2 className="text-lg font-extrabold text-white">Active Projects & Unfinished Drafts</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <div key={p.id} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between hover:border-indigo-500/50 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    Target: {p.target}
                  </span>
                  {p.isDraft ? (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">Draft</span>
                  ) : (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Published</span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white">{p.name}</h3>
                <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">{p.prompt}</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => {
                    setActiveProjectId(p.id);
                    router.push(`/preview/${p.id}`);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold hover:bg-indigo-600/40 transition-colors"
                >
                  Open in Workbench
                </button>

                <button
                  onClick={() => deleteProject(p.id)}
                  className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                  title="Delete Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
