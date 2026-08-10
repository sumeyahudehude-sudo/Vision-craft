'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useVisionCraftStore } from '@/lib/store';
import { 
  Video, 
  Upload, 
  Sparkles, 
  Zap, 
  Play, 
  Plus, 
  CheckCircle2, 
  Download, 
  Sliders, 
  Layers, 
  Palette, 
  Film,
  Box
} from 'lucide-react';

export default function MediaStudioPage() {
  const { projects, activeProjectId, attachMediaToProject } = useVisionCraftStore();
  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  const [assetMode, setAssetMode] = useState<'upload' | 'prompt' | 'auto'>('auto');
  const [logoPrompt, setLogoPrompt] = useState('Cyberpunk neon shield icon with electric purple gradient');
  const [videoPrompt, setVideoPrompt] = useState('3D holographic particle title card animation with cinematic flare');
  const [accentColor, setAccentColor] = useState('#6366f1');
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewProgress, setPreviewProgress] = useState(100);
  const [attachedTarget, setAttachedTarget] = useState<'web' | 'mobile' | 'both' | 'none'>('both');
  const [notification, setNotification] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Draw rendered logo on Canvas
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Background
        const grad = ctx.createRadialGradient(
          canvas.width / 2, canvas.height / 2, 10,
          canvas.width / 2, canvas.height / 2, 120
        );
        grad.addColorStop(0, accentColor);
        grad.addColorStop(1, '#0f172a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Glowing emblem
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 20;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, 36, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#020617';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(activeProject ? activeProject.name.charAt(0) : 'V', canvas.width / 2, canvas.height / 2);
      }
    }
  }, [accentColor, activeProject]);

  const handleGenerateAsset = () => {
    setIsGenerating(true);
    setPreviewProgress(0);

    const interval = setInterval(() => {
      setPreviewProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  const handleAttachMedia = (targetScope: 'web' | 'mobile' | 'both') => {
    setAttachedTarget(targetScope);
    const logoSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="28" fill="${encodeURIComponent(accentColor)}"/><circle cx="60" cy="60" r="32" fill="white"/><text x="60" y="70" font-family="sans-serif" font-size="36" font-weight="bold" fill="%230f172a" text-anchor="middle">${activeProject?.name.charAt(0) || 'V'}</text></svg>`;

    if (activeProject) {
      attachMediaToProject(activeProject.id, {
        logoUrl: logoSvg,
        introVideoUrl: 'https://visioncraft.new/assets/promo-intro-video.mp4',
        attachedTo: targetScope,
        logoPrompt,
        videoPrompt,
      });
    }

    setNotification(`Successfully attached Branding Assets to [${targetScope.toUpperCase()}] target!`);
    setTimeout(() => setNotification(null), 3500);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 text-slate-100">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-2">
          <Video className="w-3.5 h-3.5 text-purple-400" />
          <span>In-Browser WebGL/Canvas Asset Studio</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Integrated Logo & Intro Video Generator
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Create high-resolution vector logos and 3D promotional intro videos directly in browser without external dependencies.
        </p>
      </div>

      {notification && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{notification}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Asset Selection Flow */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            1. Asset Selection Mode
          </h2>

          <div className="space-y-3">
            <button
              onClick={() => setAssetMode('upload')}
              className={`w-full p-3.5 rounded-2xl border text-xs font-semibold flex items-center justify-between transition-all ${
                assetMode === 'upload'
                  ? 'bg-purple-600/20 border-purple-500 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Upload className="w-4 h-4 text-purple-400" />
                <span>Upload Existing Asset</span>
              </div>
            </button>

            <button
              onClick={() => setAssetMode('prompt')}
              className={`w-full p-3.5 rounded-2xl border text-xs font-semibold flex items-center justify-between transition-all ${
                assetMode === 'prompt'
                  ? 'bg-purple-600/20 border-purple-500 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Generate with Custom Prompt</span>
              </div>
            </button>

            <button
              onClick={() => setAssetMode('auto')}
              className={`w-full p-3.5 rounded-2xl border text-xs font-semibold flex items-center justify-between transition-all ${
                assetMode === 'auto'
                  ? 'bg-purple-600/20 border-purple-500 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Zap className="w-4 h-4 text-purple-400" />
                <span>Auto-Generate from App Context</span>
              </div>
            </button>
          </div>

          {/* Color palette selector */}
          <div className="space-y-2 pt-2">
            <label className="text-xs font-bold text-slate-300">Brand Color Accent:</label>
            <div className="flex items-center gap-3">
              {['#6366f1', '#a855f7', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'].map((color) => (
                <button
                  key={color}
                  onClick={() => setAccentColor(color)}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    accentColor === color ? 'scale-110 border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerateAsset}
            disabled={isGenerating}
            className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Film className="w-4 h-4" />
            <span>{isGenerating ? 'Rendering Engine Active...' : 'Generate Branding Assets'}</span>
          </button>
        </div>

        {/* Middle Column: Rendered Asset Preview */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              2. Rendered Canvas & Video Preview
            </h2>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center space-y-4 min-h-[220px]">
              <canvas ref={canvasRef} width={140} height={140} className="rounded-3xl shadow-2xl border border-slate-800" />

              <div className="space-y-1 text-center">
                <div className="text-xs font-bold text-white">{activeProject?.name || 'VisionCraft App'} Mark</div>
                <div className="text-[11px] text-slate-400 font-mono">Format: Vector PNG + MP4 Promo Intro</div>
              </div>
            </div>
          </div>

          {isGenerating && (
            <div className="space-y-1 text-xs font-mono text-purple-300">
              <div className="flex justify-between">
                <span>WebGL Asset Compilation:</span>
                <span>{previewProgress}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden">
                <div className="h-full bg-purple-500 transition-all duration-200" style={{ width: `${previewProgress}%` }}></div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Project Linker & Explicit ADD Buttons */}
        <div className="p-6 rounded-3xl bg-gradient-to-b from-indigo-950/60 to-slate-900 border border-indigo-500/30 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-indigo-300 uppercase tracking-wider">
              3. Project Linker & Attachment Hub
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Attach generated logo marks and 3D promotional intro videos directly to your active project build target.
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handleAttachMedia('web')}
              className="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-sky-500 text-xs font-bold text-sky-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-sky-400" />
              <span>Add Logo/Video to Web App</span>
            </button>

            <button
              onClick={() => handleAttachMedia('mobile')}
              className="w-full py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500 text-xs font-bold text-emerald-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-emerald-400" />
              <span>Add Logo/Video to Mobile App</span>
            </button>

            <button
              onClick={() => handleAttachMedia('both')}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Logo/Video to Both Projects</span>
            </button>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 text-center font-mono">
            Linked Project: <span className="text-white font-bold">{activeProject?.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
