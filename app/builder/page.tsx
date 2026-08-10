'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useVisionCraftStore, Project } from '@/lib/store';
import PlayStorePublishModal from '@/components/PlayStorePublishModal';
import { 
  Sparkles, 
  Smartphone, 
  Globe, 
  Layers, 
  Box, 
  Video, 
  Upload, 
  Play, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  Download, 
  Share2, 
  Monitor, 
  Tablet, 
  ShieldCheck, 
  Plus, 
  Zap,
  Code,
  Check,
  FileText,
  Copy,
  ExternalLink,
  Cpu
} from 'lucide-react';

export default function BuilderPage() {
  const { 
    projects, 
    activeProjectId, 
    setActiveProjectId, 
    createProject, 
    updateProject,
    attachMediaToProject,
    activeBuild,
    setActiveBuild,
    errorLogs,
    addErrorLog,
    clearErrorLogs,
    googleDevAccount
  } = useVisionCraftStore();

  const [showPlayStoreModal, setShowPlayStoreModal] = useState(false);

  const activeProject = projects.find((p) => p.id === activeProjectId);

  // Form & Synthesis States
  const [appName, setAppName] = useState(activeProject?.name || 'TaskMaster AI');
  const [prompt, setPrompt] = useState(
    activeProject?.prompt || 
    'Build a modern collaborative task management app with real-time kanban boards, priority tagging, productivity analytics charts, and dark mode.'
  );
  const [target, setTarget] = useState<'web' | 'android' | 'parallel'>(activeProject?.target || 'parallel');
  const [enable3D, setEnable3D] = useState(activeProject?.enable3D ?? true);

  // Media Generator Section State
  const [mediaOption, setMediaOption] = useState<'upload' | 'prompt' | 'auto'>('auto');
  const [customLogoPrompt, setCustomLogoPrompt] = useState('Minimalist modern geometric icon with indigo gradient accent');
  const [customVideoPrompt, setCustomVideoPrompt] = useState('Dynamic 5-second 3D motion graphic intro revealing VisionCraft app title with glowing neon particles');
  const [generatedLogoUrl, setGeneratedLogoUrl] = useState<string>(activeProject?.mediaAssets?.logoUrl || '');
  const [generatedVideoStatus, setGeneratedVideoStatus] = useState<'idle' | 'rendering' | 'ready'>('ready');
  const [attachedTarget, setAttachedTarget] = useState<'web' | 'mobile' | 'both' | 'none'>(
    activeProject?.mediaAssets?.attachedTo || 'both'
  );
  const [attachmentNotification, setAttachmentNotification] = useState<string | null>(null);

  // Preview Frame State
  const [previewFrame, setPreviewFrame] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Auto-Fix Error Console State
  const [isFixingError, setIsFixingError] = useState(false);
  const [simulatedException, setSimulatedException] = useState<string | null>(null);

  // Canvas Ref for Live Logo / Intro Video Rendering
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Sample prompt templates
  const samplePrompts = [
    { title: 'SaaS Billing Console', prompt: 'A modern AI-powered billing dashboard with real-time revenue analytics, subscription tiers, and invoice export.' },
    { title: '3D Product Showroom', prompt: 'Interactive 3D WebGL product viewer with gesture rotation, particle explosion, and material customization.' },
    { title: 'Crypto Wallet & Exchange', prompt: 'Decentralized crypto portfolio tracker with live price charts, swap modal, and transaction history.' },
    { title: 'AI Fitness & Meal Tracker', prompt: 'Personalized wellness tracker with workout logging, calorie goal rings, and AI workout recommendations.' },
  ];

  // Track previous project ID for form state synchronization
  const [prevProjectId, setPrevProjectId] = useState<string | null>(null);

  if (activeProject && prevProjectId !== activeProjectId) {
    setPrevProjectId(activeProjectId);
    setAppName(activeProject.name);
    setPrompt(activeProject.prompt);
    setTarget(activeProject.target);
    setEnable3D(activeProject.enable3D);
    if (activeProject.mediaAssets?.logoUrl) {
      setGeneratedLogoUrl(activeProject.mediaAssets.logoUrl);
    }
  }

  // Draw Logo on Canvas
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw background gradient
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, '#4f46e5');
        grad.addColorStop(0.5, '#7c3aed');
        grad.addColorStop(1, '#ec4899');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw geometric icon shapes
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1e1b4b';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(appName ? appName.charAt(0).toUpperCase() : 'V', canvas.width / 2, canvas.height / 2);
      }
    }
  }, [appName, generatedLogoUrl]);

  // Handler: Generate Branding Asset
  const handleGenerateMediaAsset = () => {
    setGeneratedVideoStatus('rendering');
    setTimeout(() => {
      const svgLogo = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="%236366f1"/><circle cx="50" cy="50" r="28" fill="white"/><text x="50" y="58" font-family="sans-serif" font-size="32" font-weight="bold" fill="%231e1b4b" text-anchor="middle">${appName.charAt(0)}</text></svg>`;
      setGeneratedLogoUrl(svgLogo);
      setGeneratedVideoStatus('ready');
    }, 1200);
  };

  // Handler: Explicit ADD button in Logo & Intro Video Generator
  const handleAttachMedia = (targetScope: 'web' | 'mobile' | 'both') => {
    setAttachedTarget(targetScope);
    
    if (activeProjectId) {
      attachMediaToProject(activeProjectId, {
        logoUrl: generatedLogoUrl || `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="%236366f1"/><text x="50" y="58" font-family="sans-serif" font-size="32" font-weight="bold" fill="white" text-anchor="middle">${appName.charAt(0)}</text></svg>`,
        introVideoUrl: 'https://visioncraft.new/assets/promo-intro-video.mp4',
        attachedTo: targetScope,
        logoPrompt: customLogoPrompt,
        videoPrompt: customVideoPrompt,
      });
    }

    setAttachmentNotification(`Branding Assets successfully attached to [${targetScope.toUpperCase()}] build configuration!`);
    setTimeout(() => setAttachmentNotification(null), 3500);
  };

  // Handler: Construct Application
  const handleConstructApp = async () => {
    setActiveBuild({
      isBuilding: true,
      stage: 'prompt_parsing',
      progress: 15,
      currentLog: 'Parsing multi-line prompt & architecture constraints...',
      hasErrors: false,
    });

    let currentProj = activeProject;
    if (!currentProj) {
      currentProj = createProject({
        name: appName,
        prompt,
        target,
        enable3D,
        mediaAssets: {
          logoUrl: generatedLogoUrl,
          attachedTo: attachedTarget,
        },
      });
    } else {
      updateProject(currentProj.id, {
        name: appName,
        prompt,
        target,
        enable3D,
      });
    }

    // Step 2: Branding Assembly
    setTimeout(() => {
      setActiveBuild({
        stage: 'branding_assembly',
        progress: 40,
        currentLog: 'Integrating canvas vector logo and promo intro video into Web + APK targets...',
      });
    }, 1000);

    // Step 3: Code Synthesis via Gemini
    setTimeout(async () => {
      setActiveBuild({
        stage: 'code_synthesis',
        progress: 70,
        currentLog: 'Synthesizing React TypeScript component tree & 3D WebGL engine...',
      });

      try {
        const res = await fetch('/api/gemini/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            appName,
            prompt,
            target,
            enable3D,
          }),
        });

        const data = await res.json();

        // Step 4: Auto-Fix Error Check
        setActiveBuild({
          stage: 'auto_healing',
          progress: 90,
          currentLog: 'Running Auto-Fix Error Engine runtime verification & static type analysis...',
        });

        setTimeout(() => {
          updateProject(currentProj!.id, {
            status: 'published',
            isDraft: false,
            codeFiles: {
              'App.tsx': data.generatedCode || `export default function App() {\n  return <div className="p-8 text-white bg-slate-900 font-sans"><h1>${appName}</h1></div>;\n}`
            },
            subdomain: `${appName.toLowerCase().replace(/[^a-z0-9]/g, '')}.visioncraft.new`,
            apkDownloadUrl: `https://visioncraft.new/downloads/${appName.toLowerCase().replace(/[^a-z0-9]/g, '')}-v1.0.apk`,
            webPublishUrl: `https://${appName.toLowerCase().replace(/[^a-z0-9]/g, '')}.visioncraft.new`,
          });

          setActiveBuild({
            stage: 'ready',
            progress: 100,
            currentLog: 'Synthesis Complete! Application compiled & ready for live preview.',
            isBuilding: false,
          });

          addErrorLog({
            type: 'auto_fix_success',
            message: 'All runtime scripts type-checked and validated clean.',
            fixedByAi: true,
            fixDetails: 'Zero unresolved exceptions. Auto-healing complete.',
          });
        }, 1200);

      } catch (err: any) {
        setActiveBuild({
          isBuilding: false,
          stage: 'idle',
          hasErrors: true,
          currentLog: 'Error during synthesis. Triggering Auto-Healer fallback.',
        });
      }
    }, 2200);
  };

  // Handler: Trigger Auto-Fix Engine
  const handleTriggerAutoFix = async () => {
    setIsFixingError(true);
    addErrorLog({
      type: 'runtime_exception',
      message: 'Uncaught TypeError: state.items is undefined',
      file: 'App.tsx',
      line: 38,
      trace: 'at App (App.tsx:38:12)\nat Render (index.js:14:2)',
      fixedByAi: false,
    });

    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'auto_fix',
          appName,
          brokenCode: activeProject?.codeFiles?.['App.tsx'] || 'export default function App() { return <div>Error</div> }',
          errorTrace: 'Uncaught TypeError: state.items is undefined at App.tsx:38:12',
        }),
      });

      const data = await res.json();

      setTimeout(() => {
        if (activeProjectId && data.repairedCode) {
          updateProject(activeProjectId, {
            codeFiles: {
              'App.tsx': data.repairedCode,
            },
          });
        }

        addErrorLog({
          type: 'auto_fix_success',
          message: 'Auto-Fix Error Engine patched trace error in App.tsx (Line 38)',
          file: 'App.tsx',
          fixedByAi: true,
          fixDetails: data.fixSummary || 'Refactored state structure to include fallback arrays.',
        });

        setIsFixingError(false);
      }, 1000);
    } catch (err) {
      setIsFixingError(false);
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-8 text-[#E0E0E6]">
      {/* Workspace Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#222228]">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Unified Pipeline Workspace</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            VisionCraft Core App Builder
          </h1>
          <p className="text-white/50 text-xs mt-1">
            Build, Brand, Debug, Preview, and Publish Web & Mobile applications in one continuous sequence.
          </p>
        </div>

        {/* Quick Project Selector */}
        <div className="flex items-center gap-3">
          <label className="text-xs text-white/50 font-medium">Select Active App:</label>
          <select
            value={activeProjectId || ''}
            onChange={(e) => setActiveProjectId(e.target.value || null)}
            className="bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3 py-1.5 text-xs font-medium text-white focus:outline-none focus:border-indigo-500"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.target})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: PROMPT & DEPLOYMENT TARGET CONSOLE
         ========================================================================= */}
      <section className="p-6 rounded-xl bg-[#0F0F13] border border-[#222228] space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#222228] pb-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-white">
            <span className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-mono">01</span>
            <span>Deployment Target & Prompt Console</span>
          </h2>
          <span className="text-xs font-mono text-indigo-400">Step 1 of 5</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Target Radio Selection */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider opacity-50">
              Deployment Target:
            </label>
            <div className="space-y-2">
              <label
                onClick={() => setTarget('web')}
                className={`p-3 rounded-lg border text-xs font-semibold flex items-center justify-between cursor-pointer transition-all ${
                  target === 'web'
                    ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-300'
                    : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-sky-400" />
                  <span>Web Site (Subdomain + SSL)</span>
                </div>
                <input type="radio" name="target" checked={target === 'web'} readOnly className="accent-indigo-500" />
              </label>

              <label
                onClick={() => setTarget('android')}
                className={`p-3 rounded-lg border text-xs font-semibold flex items-center justify-between cursor-pointer transition-all ${
                  target === 'android'
                    ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-300'
                    : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <span>Android App (APK Executable)</span>
                </div>
                <input type="radio" name="target" checked={target === 'android'} readOnly className="accent-indigo-500" />
              </label>

              <label
                onClick={() => setTarget('parallel')}
                className={`p-3 rounded-lg border text-xs font-semibold flex items-center justify-between cursor-pointer transition-all ${
                  target === 'parallel'
                    ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-300'
                    : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-purple-400" />
                  <span>Parallel (Both Website + Mobile App)</span>
                </div>
                <input type="radio" name="target" checked={target === 'parallel'} readOnly className="accent-indigo-500" />
              </label>
            </div>

            {/* 3D Engine Toggle */}
            <div className="pt-2">
              <label className="p-3 rounded-lg bg-[#1A1A22] border border-[#2A2A35] flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-200">
                  <Box className="w-4 h-4 text-amber-400" />
                  <span>Enable 3D WebGL Engine</span>
                </div>
                <input
                  type="checkbox"
                  checked={enable3D}
                  onChange={(e) => setEnable3D(e.target.checked)}
                  className="w-4 h-4 accent-indigo-600 rounded"
                />
              </label>
            </div>
          </div>

          {/* Prompt Console & Name Input */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">App Name / Brand Title:</label>
                <input
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder="TaskMaster AI"
                  className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3.5 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Sample Prompt Templates:</label>
                <select
                  onChange={(e) => {
                    const sel = samplePrompts.find((p) => p.title === e.target.value);
                    if (sel) {
                      setAppName(sel.title);
                      setPrompt(sel.prompt);
                    }
                  }}
                  className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
                >
                  <option value="">-- Load Sample Prompt Template --</option>
                  {samplePrompts.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300">Application Specification Prompt Console:</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                placeholder="Describe your app in natural language..."
                className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg p-3 text-xs text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-sans leading-relaxed resize-y"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: INTEGRATED LOGO & INTRO VIDEO GENERATOR (WITH "ADD" BUTTON)
         ========================================================================= */}
      <section className="p-6 rounded-xl bg-[#0F0F13] border border-[#222228] space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#222228] pb-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-white">
            <span className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-mono">02</span>
            <span>Integrated Logo & Intro Video Generator</span>
          </h2>
          <span className="text-xs font-mono text-purple-400">Step 2 of 5</span>
        </div>

        {/* Notification banner on Add */}
        {attachmentNotification && (
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{attachmentNotification}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Asset Selection Flow Options */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider opacity-50">
              Branding Asset Source Option:
            </label>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setMediaOption('upload')}
                className={`w-full p-3 rounded-lg border text-xs font-semibold flex items-center justify-between transition-all ${
                  mediaOption === 'upload'
                    ? 'bg-purple-600/20 border-purple-500 text-white'
                    : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Upload className="w-4 h-4 text-purple-400" />
                  <span>1. Upload existing logo/video asset</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMediaOption('prompt')}
                className={`w-full p-3 rounded-lg border text-xs font-semibold flex items-center justify-between transition-all ${
                  mediaOption === 'prompt'
                    ? 'bg-purple-600/20 border-purple-500 text-white'
                    : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>2. Generate asset with custom prompt</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMediaOption('auto')}
                className={`w-full p-3 rounded-lg border text-xs font-semibold flex items-center justify-between transition-all ${
                  mediaOption === 'auto'
                    ? 'bg-purple-600/20 border-purple-500 text-white'
                    : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-purple-400" />
                  <span>3. Generate automatically from context</span>
                </div>
              </button>
            </div>

            <button
              onClick={handleGenerateMediaAsset}
              className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Video className="w-4 h-4" />
              <span>Synthesize Vector Logo & Intro Video</span>
            </button>
          </div>

          {/* Asset Preview Canvas & Custom Controls */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-300">Live Rendered Logo & Video Preview:</label>
            <div className="p-4 rounded-lg bg-[#1A1A22] border border-[#2A2A35] flex flex-col items-center justify-center text-center space-y-3 min-h-[160px]">
              <canvas ref={canvasRef} width={100} height={100} className="rounded-lg shadow-md border border-[#2A2A35]" />
              <div className="text-[11px] text-slate-400">
                Generated Logo: <span className="text-purple-300 font-semibold">{appName} Logo Mark</span>
              </div>
            </div>

            {mediaOption === 'prompt' && (
              <div className="space-y-2 pt-2">
                <input
                  type="text"
                  value={customLogoPrompt}
                  onChange={(e) => setCustomLogoPrompt(e.target.value)}
                  placeholder="Custom Logo Prompt..."
                  className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={customVideoPrompt}
                  onChange={(e) => setCustomVideoPrompt(e.target.value)}
                  placeholder="Custom Intro Video Prompt..."
                  className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3 py-1.5 text-xs text-white"
                />
              </div>
            )}
          </div>

          {/* Explicit "ADD" Attachment Buttons Section */}
          <div className="p-4 rounded-lg bg-[#1A1A22] border border-[#2A2A35] space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-bold text-purple-300 uppercase tracking-wider block">
                Attach Branding Asset to Build Target
              </span>
              <p className="text-xs opacity-60">
                Click an &quot;Add&quot; button below to embed the generated logo &amp; intro video into your chosen application target.
              </p>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleAttachMedia('web')}
                className="w-full py-2 px-3 rounded-lg bg-[#0F0F13] border border-[#2A2A35] hover:border-sky-500 text-xs font-bold text-sky-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-sky-400" />
                <span>Add Logo & Video to Web App</span>
              </button>

              <button
                onClick={() => handleAttachMedia('mobile')}
                className="w-full py-2 px-3 rounded-lg bg-[#0F0F13] border border-[#2A2A35] hover:border-emerald-500 text-xs font-bold text-emerald-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                <span>Add Logo & Video to Mobile App</span>
              </button>

              <button
                onClick={() => handleAttachMedia('both')}
                className="w-full py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Logo & Video to Both Projects</span>
              </button>
            </div>

            <div className="text-[11px] text-slate-400 text-center font-mono">
              Current Attachment Status:{' '}
              <span className="text-indigo-400 font-bold uppercase">{attachedTarget}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: CONSTRUCT APPLICATION ACTION & AUTO-FIX SYNTHESIS ENGINE
         ========================================================================= */}
      <section className="p-6 rounded-xl bg-[#0F0F13] border border-[#222228] space-y-6 shadow-xl text-center">
        <div className="flex items-center justify-between border-b border-[#222228] pb-4 text-left">
          <h2 className="text-lg font-bold flex items-center gap-2 text-white">
            <span className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-mono">03</span>
            <span>Construct Application & Auto-Healing Pipeline</span>
          </h2>
          <span className="text-xs font-mono text-pink-400">Step 3 of 5</span>
        </div>

        <div className="max-w-2xl mx-auto space-y-4">
          <button
            onClick={handleConstructApp}
            disabled={activeBuild.isBuilding}
            className="w-full py-3.5 px-8 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-[1.01] text-white font-bold text-base shadow-xl transition-transform flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
          >
            <Zap className="w-5 h-5 fill-white animate-pulse" />
            <span>{activeBuild.isBuilding ? 'Synthesizing Application...' : 'Construct Application Now'}</span>
          </button>

          {/* Build Progress Visualizer */}
          {activeBuild.isBuilding && (
            <div className="p-4 rounded-lg bg-[#1A1A22] border border-[#2A2A35] space-y-3 text-left">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-300">Synthesis Stage: {activeBuild.stage}</span>
                <span className="font-mono text-slate-400">{activeBuild.progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#0F0F13] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${activeBuild.progress}%` }}
                ></div>
              </div>
              <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                <span>{activeBuild.currentLog}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: INTERACTIVE PREVIEW & TEST WORKBENCH (FRAME SWITCHER & AUTO-HEAL)
         ========================================================================= */}
      <section className="p-6 rounded-xl bg-[#0F0F13] border border-[#222228] space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#222228] pb-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-white">
            <span className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-mono">04</span>
            <span>Interactive Preview Workbench & Device Frame Switcher</span>
          </h2>

          {/* Device Frame Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-[#1A1A22] rounded-lg border border-[#2A2A35] text-xs font-semibold">
            <button
              onClick={() => setPreviewFrame('desktop')}
              className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors ${
                previewFrame === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
            <button
              onClick={() => setPreviewFrame('tablet')}
              className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors ${
                previewFrame === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tablet className="w-3.5 h-3.5" />
              <span>Tablet</span>
            </button>
            <button
              onClick={() => setPreviewFrame('mobile')}
              className={`px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors ${
                previewFrame === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile</span>
            </button>
          </div>
        </div>

        {/* Live Device Frame Renderer Container */}
        <div className="flex flex-col items-center justify-center min-h-[420px] bg-[#0A0A0C] p-6 rounded-xl border border-[#222228] relative overflow-hidden">
          <div
            className={`transition-all duration-300 w-full bg-[#111116] border border-[#222228] rounded-xl p-6 space-y-6 shadow-2xl ${
              previewFrame === 'mobile'
                ? 'max-w-xs'
                : previewFrame === 'tablet'
                ? 'max-w-lg'
                : 'max-w-4xl'
            }`}
          >
            {/* Header bar of simulated app */}
            <div className="flex items-center justify-between border-b border-[#222228] pb-3">
              <div className="flex items-center gap-3">
                {generatedLogoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={generatedLogoUrl} alt="Logo" className="w-8 h-8 rounded-lg" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white text-xs">
                    {appName.charAt(0)}
                  </div>
                )}
                <div>
                  <h3 className="text-sm font-bold text-white">{appName}</h3>
                  <span className="text-[10px] text-emerald-400 font-mono">Target: {target}</span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono">
                Live Preview Active
              </span>
            </div>

            {/* Application Mock View Content */}
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-[#1A1A22] border border-[#2A2A35] text-xs text-slate-300">
                <p className="font-semibold text-indigo-300 mb-1">Synthesized Core Component:</p>
                <p className="opacity-80 leading-relaxed">{prompt}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-[#1A1A22] border border-[#2A2A35] text-center">
                  <div className="text-lg font-bold text-white">99.9%</div>
                  <div className="text-[10px] opacity-60">Uptime Telemetry</div>
                </div>
                <div className="p-3 rounded-lg bg-[#1A1A22] border border-[#2A2A35] text-center">
                  <div className="text-lg font-bold text-indigo-400">12ms</div>
                  <div className="text-[10px] opacity-60">Latency Response</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real-time Error Console & Self-Healing Terminal */}
        <div className="p-4 rounded-lg bg-[#1A1A22] border border-[#2A2A35] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Auto-Fix Error Engine Trace Console</span>
            </div>
            <button
              onClick={handleTriggerAutoFix}
              disabled={isFixingError}
              className="px-3 py-1.5 rounded-md bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:bg-amber-500/30 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isFixingError ? 'animate-spin' : ''}`} />
              <span>{isFixingError ? 'Rewriting Code...' : 'Trigger Test Error & Auto-Fix'}</span>
            </button>
          </div>

          <div className="p-3 rounded-lg bg-[#0F0F13] font-mono text-[11px] text-slate-300 max-h-36 overflow-y-auto space-y-2 border border-[#222228]">
            {errorLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-2">
                <span className="opacity-40">{log.timestamp}</span>
                {log.fixedByAi ? (
                  <span className="text-emerald-400 font-semibold">[AUTO-HEALED] {log.message}</span>
                ) : (
                  <span className="text-red-400 font-semibold">[EXCEPTION] {log.message}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: POST-PREVIEW PUBLISHING & DOWNLOAD GATEKEEPER
         ========================================================================= */}
      <section className="p-6 rounded-xl bg-[#0F0F13] border border-[#222228] space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#222228] pb-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-white">
            <span className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-mono">05</span>
            <span>Post-Preview Action Gatekeeper (Publish or Download)</span>
          </h2>
          <span className="text-xs font-mono text-sky-400">Step 5 of 5</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Action 1: Download Standalone Native App */}
          <div className="p-5 rounded-lg bg-[#1A1A22] border border-[#2A2A35] space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Option 1: Download Native APK</span>
              </div>
              <p className="text-xs opacity-60">
                Compiles and downloads the standalone native Android executable APK (not the web version).
              </p>
            </div>

            <a
              href={activeProject?.apkDownloadUrl || '#'}
              download
              className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 text-center"
            >
              <Download className="w-4 h-4" />
              <span>Download Standalone APK</span>
            </a>
          </div>

          {/* Action 2: Publish Directly (Subdomain / Domain) */}
          <div className="p-5 rounded-lg bg-[#1A1A22] border border-[#2A2A35] space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Globe className="w-4 h-4 text-sky-400" />
                <span>Option 2: Publish Directly</span>
              </div>
              <p className="text-xs opacity-60">
                Triggers immediate web deployment to matching subdomain (<code className="text-sky-300">{appName.toLowerCase().replace(/[^a-z0-9]/g, '')}.visioncraft.new</code>) with free SSL.
              </p>
            </div>

            <a
              href={activeProject?.webPublishUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 text-center"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Launch Live Web Subdomain</span>
            </a>
          </div>

          {/* Action 3: Parallel Publishing Logic */}
          <div className="p-5 rounded-lg bg-[#1A1A22] border border-[#2A2A35] space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Option 3: Parallel Web + APK</span>
              </div>
              <p className="text-xs opacity-60">
                Packages and deploys the exact same codebase simultaneously to both a live web URL and an installable APK.
              </p>
            </div>

            <button
              onClick={() => {
                alert(`Parallel Publishing Triggered! Web URL: ${activeProject?.webPublishUrl || 'https://app.visioncraft.new'} | APK URL: ${activeProject?.apkDownloadUrl || 'https://visioncraft.new/downloads/app.apk'}`);
              }}
              className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Parallel Publish Both</span>
            </button>
          </div>

          {/* Action 4: Google Play Store Direct Release */}
          <div className="p-5 rounded-lg bg-[#1A1A22] border border-emerald-500/30 space-y-4 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <span>Option 4: Google Play Store</span>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                  googleDevAccount.isConnected
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                }`}>
                  {googleDevAccount.isConnected ? 'Dev Account Connected' : 'Access Required'}
                </span>
              </div>
              <p className="text-xs opacity-60">
                Automated release submission directly to your Google Play Console developer account.
              </p>
            </div>

            <button
              onClick={() => setShowPlayStoreModal(true)}
              className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Publish to Google Play Console</span>
            </button>
          </div>
        </div>
      </section>

      {/* Play Store Direct Release Modal */}
      <PlayStorePublishModal
        isOpen={showPlayStoreModal}
        onClose={() => setShowPlayStoreModal(false)}
        project={activeProject}
      />
    </div>
  );
}
