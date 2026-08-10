'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, Fingerprint, Scale } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="p-6 md:p-12 max-w-4xl mx-auto space-y-8 text-slate-200">
      <div className="border-b border-slate-800 pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Security & Data Protection</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Privacy Policy & Biometric Protection</h1>
        <p className="text-slate-400 text-xs">Last updated: August 2026 • VisionCraft Systems (visioncraft.new)</p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-slate-300">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">1. WebAuthn Biometric Security & Passkey Integrity</h2>
          <p>
            VisionCraft integrates browser-native WebAuthn APIs (<code className="text-indigo-300">navigator.credentials.get / create</code>). Biometric authentication data (fingerprints, Touch ID, Face ID, Windows Hello) is processed exclusively on your device&apos;s local hardware security module (Secure Enclave or TPM). VisionCraft servers never receive or store raw biometric data.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">2. API Key Vault Encryption</h2>
          <p>
            API keys provided in the Settings Vault (OpenAI, Anthropic, Custom Endpoints) are encrypted at rest using AES-256 and transmitted exclusively over TLS 1.3 server-side tunnels.
          </p>
        </section>

        {/* 30% REVENUE SHARE DISCLOSURE SECTION */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 font-bold text-white text-base">
            <Lock className="w-5 h-5 text-emerald-400" />
            <span>3. Financial Disclosures & 30% Infrastructure Split</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Revenue telemetry processing adheres to PCI-DSS Level 1 compliance. All in-app earnings and advertising revenue collected through VisionCraft hosted domains are subject to an explicit <strong>30% platform infrastructure share</strong> to cover server execution, AI synthesis tokens, and CDN bandwidth. Net earnings (70%) are disbursed securely via Stripe Connect.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">4. Generative AI Code & Asset Telemetry</h2>
          <p>
            User prompts are processed by Gemini 3.6 Flash models solely to synthesize application source code, vector logos, and promotional intro videos. Prompts are strictly excluded from public model training sets.
          </p>
        </section>
      </div>

      <div className="pt-6 border-t border-slate-800 flex gap-4 text-xs font-semibold text-slate-400">
        <Link href="/terms" className="hover:text-white transition-colors">
          View Terms of Service
        </Link>
        <span>•</span>
        <Link href="/builder" className="hover:text-white transition-colors">
          Return to Workspace
        </Link>
      </div>
    </div>
  );
}
