'use client';

import React, { useState } from 'react';
import { useVisionCraftStore } from '@/lib/store';
import { 
  Globe, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  Copy, 
  Server, 
  ArrowRight, 
  RefreshCw,
  Zap,
  Lock
} from 'lucide-react';

export default function HostingPage() {
  const { projects, updateProject, activeProjectId } = useVisionCraftStore();
  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  const [subdomainInput, setSubdomainInput] = useState(
    activeProject?.subdomain?.replace('.visioncraft.new', '') || 'taskmaster'
  );
  const [customDomainInput, setCustomDomainInput] = useState(
    activeProject?.customDomain || 'taskmaster.app'
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isProvisioning, setIsProvisioning] = useState(false);

  const handleUpdateSubdomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject) return;

    const formatted = `${subdomainInput.toLowerCase().replace(/[^a-z0-9-]/g, '')}.visioncraft.new`;
    updateProject(activeProject.id, {
      subdomain: formatted,
      webPublishUrl: `https://${formatted}`,
    });

    setStatusMessage(`Subdomain updated to https://${formatted}`);
    setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleBindCustomDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject) return;

    setIsProvisioning(true);
    setTimeout(() => {
      updateProject(activeProject.id, {
        customDomain: customDomainInput,
        customDomainSsl: 'active',
      });
      setIsProvisioning(false);
      setStatusMessage(`Custom domain https://${customDomainInput} bound & SSL active!`);
      setTimeout(() => setStatusMessage(null), 3500);
    }, 1200);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 text-slate-100">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold mb-2">
          <Globe className="w-3.5 h-3.5 text-sky-400" />
          <span>Zero-Cost Web Deployment & DNS Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Hosting & Domain Management Hub
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Instant zero-cost deployment to free subdomains or connect custom domains with automated SSL provisioning.
        </p>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Free Subdomain Engine */}
        <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Free Subdomain Engine</h2>
              <p className="text-xs text-slate-400">Auto-provision matching free subdomains instantly.</p>
            </div>
          </div>

          <form onSubmit={handleUpdateSubdomain} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Desired Subdomain Name:</label>
              <div className="flex items-center">
                <input
                  type="text"
                  value={subdomainInput}
                  onChange={(e) => setSubdomainInput(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-l-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-sky-500 font-mono"
                  placeholder="myapp"
                />
                <span className="bg-slate-800 border border-l-0 border-slate-800 rounded-r-xl px-3.5 py-2.5 text-slate-400 font-mono font-semibold">
                  .visioncraft.new
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Globe className="w-4 h-4" />
              <span>Update Subdomain & Map DNS</span>
            </button>
          </form>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Current Subdomain:</span>
              <a
                href={`https://${activeProject?.subdomain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 font-mono font-semibold flex items-center gap-1 hover:underline"
              >
                <span>{activeProject?.subdomain}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">SSL Certificate:</span>
              <span className="text-emerald-400 font-mono font-semibold flex items-center gap-1">
                <Lock className="w-3 h-3" /> Auto-Provisioned (TLS 1.3)
              </span>
            </div>
          </div>
        </div>

        {/* Custom Domain Engine */}
        <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Server className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Custom Domain Engine</h2>
              <p className="text-xs text-slate-400">Bind your own domain (e.g. www.userdomain.com)</p>
            </div>
          </div>

          <form onSubmit={handleBindCustomDomain} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Custom Domain Host:</label>
              <input
                type="text"
                value={customDomainInput}
                onChange={(e) => setCustomDomainInput(e.target.value)}
                placeholder="taskmaster.app"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={isProvisioning}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isProvisioning ? 'animate-spin' : ''}`} />
              <span>{isProvisioning ? 'Provisioning SSL & Binding...' : 'Bind Custom Domain'}</span>
            </button>
          </form>

          {/* DNS Records Table */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 text-xs">
            <div className="font-bold text-slate-300">Required DNS Records:</div>
            <div className="space-y-2 font-mono text-[11px]">
              <div className="flex justify-between p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-indigo-400 font-bold">A RECORD</span>
                <span className="text-slate-300">@ ➔ 34.107.210.82</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-900 border border-slate-800">
                <span className="text-purple-400 font-bold">CNAME</span>
                <span className="text-slate-300">www ➔ edge.visioncraft.new</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
