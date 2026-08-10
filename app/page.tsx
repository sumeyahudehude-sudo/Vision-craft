'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Video, 
  Fingerprint, 
  ShieldCheck, 
  Smartphone, 
  Globe, 
  DollarSign, 
  ArrowRight,
  Zap,
  Box,
  Layers,
  Check,
  Cpu,
  Lock,
  Play
} from 'lucide-react';

export default function LandingPage() {
  const featureCards = [
    {
      icon: Video,
      title: 'Native Media & Video Engine',
      description: 'Generate vector logos and HD promo intro videos directly in-browser using WebGL canvas and WebCodecs without third-party dependencies.',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      icon: Fingerprint,
      title: 'WebAuthn Hard Sensor Biometrics',
      description: 'Hardware passkey authentication supporting Touch ID, Face ID, Windows Hello, and security keys directly via browser credentials.',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: ShieldCheck,
      title: 'Auto-Healing Preview Engine',
      description: 'Real-time error trace log monitoring that automatically rewrites broken scripts and fixes runtime crashes before deployment.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Smartphone,
      title: 'Parallel Web + Mobile Publishing',
      description: 'Build once and synthesize simultaneously into live web subdomains and native Android APK executables from one single codebase.',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      icon: Globe,
      title: 'Instant Free Subdomains & SSL',
      description: 'Auto-provision functional subdomains like myapp.visioncraft.new or attach custom domain names with instant automated SSL certificates.',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: DollarSign,
      title: 'Zero-Fee Deployment & Revenue',
      description: 'Track earnings from ads, subscriptions, and in-app purchases with transparent 30% platform infrastructure split telemetry.',
      color: 'from-green-500 to-emerald-600',
    },
  ];

  const modulesShowcase = [
    {
      id: 'builder',
      title: 'Core App Builder Workspace',
      description: 'Multi-line expansion prompt console with 3D engine toggles, target selection, and integrated media attachment.',
      href: '/builder',
      badge: 'Interactive Console',
      icon: Sparkles,
      color: 'border-indigo-500/40 bg-indigo-500/5',
    },
    {
      id: 'media',
      title: 'Logo & Intro Video Studio',
      description: 'Upload assets, generate with custom prompts, or auto-generate branding context and attach to Web or Mobile builds.',
      href: '/media',
      badge: 'Native Canvas Generator',
      icon: Video,
      color: 'border-purple-500/40 bg-purple-500/5',
    },
    {
      id: 'preview',
      title: 'Preview & Test Workbench',
      description: 'Desktop, Tablet, and Mobile device frames with active runtime trace console and post-preview publishing gatekeepers.',
      href: '/builder',
      badge: 'Frame Switcher & Auto-Healer',
      icon: Smartphone,
      color: 'border-emerald-500/40 bg-emerald-500/5',
    },
    {
      id: 'hosting',
      title: 'Hosting & Domain Hub',
      description: 'Free subdomains (visioncraft.new), custom domain binding, A/CNAME record mapping, and instant SSL provisioning.',
      href: '/dashboard/hosting',
      badge: 'Instant DNS & SSL',
      icon: Globe,
      color: 'border-sky-500/40 bg-sky-500/5',
    },
    {
      id: 'revenue',
      title: 'Income & Revenue Tracker',
      description: 'Gross income analytics across web and mobile apps with exact 30% platform infrastructure split calculation and payouts.',
      href: '/dashboard/revenue',
      badge: 'Telemetry & Payouts',
      icon: DollarSign,
      color: 'border-amber-500/40 bg-amber-500/5',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#E0E0E6] flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 overflow-hidden">
        {/* Glow ambient backgrounds */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>VisionCraft Engine v2.5 • Free Web & Mobile Synthesis</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight text-white max-w-4xl mx-auto">
            Build Apps & Websites from a{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Single Prompt
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed opacity-80">
            The next-generation AI platform that turns natural language into production-ready Web apps and Android APKs, complete with native logos, promo videos, auto-healing error checks, and zero-fee deployment.
          </p>

          {/* Primary Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/builder"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-white" />
              <span>Start Building Free</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/auth"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#1A1A22] hover:bg-[#2A2A35] border border-[#2A2A35] text-slate-200 font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <Fingerprint className="w-4 h-4 text-emerald-400" />
              <span>Sign In / Register</span>
            </Link>
          </div>

          {/* Status Badges Row */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs opacity-60">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-indigo-400" />
              <span>WebAuthn Passkey Enabled</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-purple-400" />
              <span>Gemini 3.6 Flash Core</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-cyan-400" />
              <span>Instant Parallel Web + APK</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="py-16 px-6 bg-[#0F0F13] border-t border-[#222228]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Architected for High-Performance Synthesis
            </h2>
            <p className="opacity-60 text-xs max-w-xl mx-auto">
              Everything required to prompt, brand, debug, host, and monetize applications in one seamless workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featureCards.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="p-6 rounded-lg bg-[#1A1A22] border border-[#2A2A35] hover:border-indigo-500/50 transition-all space-y-3 group"
                >
                  <div className="w-10 h-10 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-base font-bold text-white">{feat.title}</h3>
                  <p className="text-xs opacity-70 leading-relaxed">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Module Showcase */}
      <section className="py-16 px-6 border-t border-[#222228] bg-[#0A0A0C]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-bold bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20">
              Complete Functional Suite
            </span>
            <h2 className="text-2xl font-bold text-white">
              Explore the Integrated VisionCraft Modules
            </h2>
            <p className="opacity-60 text-xs max-w-xl mx-auto">
              Click any module card below to launch directly into that workspace section.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modulesShowcase.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.id}
                  href={mod.href}
                  className="p-6 rounded-lg bg-[#0F0F13] border border-[#222228] hover:border-indigo-500 transition-all space-y-4 flex flex-col justify-between group cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded bg-[#1A1A22] text-indigo-400 border border-[#2A2A35]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1A1A22] text-slate-300 border border-[#2A2A35]">
                        {mod.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs opacity-60 leading-relaxed">{mod.description}</p>
                  </div>

                  <div className="pt-2 flex items-center text-xs font-semibold text-indigo-400 group-hover:translate-x-1 transition-transform">
                    <span>Open Module Workspace</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#222228] bg-[#0F0F13] text-xs opacity-80">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
              VC
            </div>
            <div>
              <div className="font-bold text-slate-200">VisionCraft (visioncraft.new)</div>
              <div className="text-[10px] opacity-40">© 2026 VisionCraft Systems. All rights reserved.</div>
            </div>
          </div>

          <div className="flex items-center gap-6 font-medium text-slate-400">
            <Link href="/builder" className="hover:text-white transition-colors">
              App Builder
            </Link>
            <Link href="/media" className="hover:text-white transition-colors">
              Media Studio
            </Link>
            <Link href="/dashboard/hosting" className="hover:text-white transition-colors">
              Hosting
            </Link>
            <Link href="/dashboard/revenue" className="hover:text-white transition-colors">
              Revenue Tracker
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
