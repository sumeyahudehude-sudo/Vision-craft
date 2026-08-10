'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, FileText, Lock, DollarSign, Scale } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="p-6 md:p-12 max-w-4xl mx-auto space-y-8 text-slate-200">
      <div className="border-b border-slate-800 pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
          <Scale className="w-3.5 h-3.5 text-indigo-400" />
          <span>Legal & Compliance Documentation</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Terms of Service & Platform Agreements</h1>
        <p className="text-slate-400 text-xs">Last updated: August 2026 • VisionCraft Systems (visioncraft.new)</p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-slate-300">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">1. Code Ownership & Intellectual Property</h2>
          <p>
            Users retain full legal ownership of code, assets, and application configurations synthesized through the VisionCraft platform. Upon synthesis, VisionCraft grants a perpetual, worldwide, royalty-free license to deploy, export, distribute, and commercialize all generated software.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">2. Parallel Publishing Authorization</h2>
          <p>
            By utilizing VisionCraft Parallel Publishing, you authorize the platform to simultaneously compile, package, and deploy your application code across live web subdomains (visioncraft.new) and standalone Android APK distribution points.
          </p>
        </section>

        {/* CRITICAL 30% PLATFORM REVENUE SHARE DISCLOSURE SECTION */}
        <section className="p-6 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-3">
          <div className="flex items-center gap-2 font-bold text-white text-base">
            <DollarSign className="w-5 h-5 text-indigo-400" />
            <span>3. Platform Revenue Share & Infrastructure Disclosure (30% Split)</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            All monetized web applications and mobile APKs deployed using VisionCraft zero-cost hosting or managed subdomains are subject to a standard <strong>30% Platform Infrastructure & Hosting Deduction</strong>. The remaining <strong>70% Net Income</strong> is remitted directly to the user via scheduled Stripe Connect payouts. This 30% deduction covers all cloud compute, Gemini AI synthesis calls, CDN bandwidth, automated SSL provisioning, and continuous store compliance maintenance.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">4. Store Update & Compliance Mandates</h2>
          <p>
            Mobile applications built with VisionCraft must adhere to evolving Google Play Store and Apple App Store runtime policies (including annual API Level target updates). Users receive pre-banishment compliance notifications enabling 1-click automated upgrades.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">5. Generative AI Disclaimer</h2>
          <p>
            Code, vector logos, and video assets are synthesized using advanced Generative AI models (including Gemini 3.6 Flash). While VisionCraft includes automated Auto-Healing runtime verification, users are advised to review code for specialized production requirements.
          </p>
        </section>
      </div>

      <div className="pt-6 border-t border-slate-800 flex gap-4 text-xs font-semibold text-slate-400">
        <Link href="/privacy" className="hover:text-white transition-colors">
          View Privacy Policy
        </Link>
        <span>•</span>
        <Link href="/builder" className="hover:text-white transition-colors">
          Return to Workspace
        </Link>
      </div>
    </div>
  );
}
