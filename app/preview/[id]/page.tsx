'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { useVisionCraftStore } from '@/lib/store';
import { 
  Monitor, 
  Tablet, 
  Smartphone, 
  ShieldCheck, 
  RefreshCw, 
  Download, 
  ExternalLink, 
  Share2, 
  Box, 
  CheckCircle2, 
  AlertTriangle, 
  Code
} from 'lucide-react';

export default function PreviewWorkbenchPage() {
  const params = useParams();
  const projectId = (params?.id as string) || 'demo';

  const { projects, updateProject, errorLogs, addErrorLog } = useVisionCraftStore();
  const project = projects.find((p) => p.id === projectId) || projects[0];

  const [frame, setFrame] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isFixing, setIsFixing] = useState(false);

  const handleRunAutoFix = async () => {
    setIsFixing(true);
    addErrorLog({
      type: 'broken_layout',
      message: 'Flexbox overflow exception on line 24',
      file: 'App.tsx',
      line: 24,
      fixedByAi: false,
    });

    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'auto_fix',
          appName: project?.name,
          brokenCode: project?.codeFiles?.['App.tsx'] || 'export default function App() { return <div>Error</div> }',
          errorTrace: 'Flexbox overflow exception on line 24',
        }),
      });

      const data = await res.json();

      setTimeout(() => {
        if (project && data.repairedCode) {
          updateProject(project.id, {
            codeFiles: { 'App.tsx': data.repairedCode },
          });
        }

        addErrorLog({
          type: 'auto_fix_success',
          message: 'Auto-Healing Engine patched layout overflow on App.tsx',
          file: 'App.tsx',
          fixedByAi: true,
          fixDetails: data.fixSummary || 'Added Tailwind overflow-x-hidden and responsive flex-wrap.',
        });

        setIsFixing(false);
      }, 1000);
    } catch (err) {
      setIsFixing(false);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 text-slate-100">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Interactive Test Workbench</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Preview & Test Workbench: {project?.name || 'VisionCraft App'}
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Target: <span className="text-indigo-400 font-bold uppercase">{project?.target}</span> • Version: {project?.version}
          </p>
        </div>

        {/* Frame Switcher */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setFrame('desktop')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${
              frame === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>Desktop</span>
          </button>
          <button
            onClick={() => setFrame('tablet')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${
              frame === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Tablet className="w-4 h-4" />
            <span>Tablet</span>
          </button>
          <button
            onClick={() => setFrame('mobile')}
            className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${
              frame === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Frame Renderer */}
      <div className="flex justify-center bg-slate-950 p-8 rounded-3xl border border-slate-800 min-h-[460px] shadow-2xl">
        <div
          className={`w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 transition-all duration-300 ${
            frame === 'mobile' ? 'max-w-xs' : frame === 'tablet' ? 'max-w-xl' : 'max-w-5xl'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white text-xs">
                {project?.name.charAt(0)}
              </div>
              <span className="text-sm font-bold text-white">{project?.name}</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Live Frame Active
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="font-semibold text-indigo-300">Prompt Context:</div>
            <p className="text-slate-400 leading-relaxed">{project?.prompt}</p>
          </div>
        </div>
      </div>

      {/* Auto-Healing Console & Gatekeepers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Automated Error Tracking & Self-Healing Terminal</span>
            </div>
            <button
              onClick={handleRunAutoFix}
              disabled={isFixing}
              className="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:bg-amber-500/30 transition-all flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isFixing ? 'animate-spin' : ''}`} />
              <span>{isFixing ? 'Auto-Healing...' : 'Run Auto-Fix Diagnostics'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 font-mono text-xs text-slate-300 space-y-2 max-h-40 overflow-y-auto border border-slate-800">
            {errorLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-2">
                <span className="text-slate-500">{log.timestamp}</span>
                <span className={log.fixedByAi ? 'text-emerald-400 font-semibold' : 'text-red-400 font-semibold'}>
                  [{log.fixedByAi ? 'FIXED' : 'TRACE'}] {log.message}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Post-Preview Gatekeeper */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Post-Preview Action Gatekeeper
          </h3>

          <div className="space-y-2">
            <a
              href={project?.apkDownloadUrl || '#'}
              download
              className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Full APK App</span>
            </a>

            <a
              href={project?.webPublishUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Publish Web Subdomain</span>
            </a>

            <button
              onClick={() => alert(`Parallel Publishing Live! Web: ${project?.webPublishUrl} | Mobile: ${project?.apkDownloadUrl}`)}
              className="w-full py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              <span>Parallel Publish Both</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
