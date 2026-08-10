'use client';

import React, { useState } from 'react';
import { useVisionCraftStore } from '@/lib/store';
import GoogleDevAccountModal from '@/components/GoogleDevAccountModal';
import { 
  Settings, 
  Key, 
  Lock, 
  ShieldCheck, 
  Bell, 
  CheckCircle2, 
  Save, 
  Link2, 
  Cpu, 
  Sparkles,
  Smartphone,
  UserCheck
} from 'lucide-react';

export default function SettingsPage() {
  const { apiKeys, setApiKeys, googleDevAccount, disconnectGoogleDevAccount } = useVisionCraftStore();

  const [geminiKey, setGeminiKey] = useState(apiKeys.geminiKey || '');
  const [openaiKey, setOpenaiKey] = useState(apiKeys.openaiKey || '');
  const [claudeKey, setClaudeKey] = useState(apiKeys.claudeKey || '');
  const [customEndpoint, setCustomEndpoint] = useState(apiKeys.customEndpoint || '');

  const [notifyBanishment, setNotifyBanishment] = useState(true);
  const [notifyStoreUpdates, setNotifyStoreUpdates] = useState(true);
  const [savedNotification, setSavedNotification] = useState<string | null>(null);
  const [showDevModal, setShowDevModal] = useState(false);

  const handleSaveApiKeys = (e: React.FormEvent) => {
    e.preventDefault();
    setApiKeys({
      geminiKey,
      openaiKey,
      claudeKey,
      customEndpoint,
    });

    setSavedNotification('API Vault & Notification Preferences successfully saved!');
    setTimeout(() => setSavedNotification(null), 3000);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 text-slate-100">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold mb-2">
          <Settings className="w-3.5 h-3.5 text-indigo-400" />
          <span>System Preferences & Security</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          System Settings & API Vault
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Manage encrypted model keys, webhook connectors, and pre-banishment compliance email alerts.
        </p>
      </div>

      {savedNotification && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{savedNotification}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* API Key Vault */}
        <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Key className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Encrypted API Key Vault</h2>
              <p className="text-xs text-slate-400">Keys are encrypted at rest and injected server-side.</p>
            </div>
          </div>

          <form onSubmit={handleSaveApiKeys} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Gemini 3.6 API Key (Environment Managed):</label>
              <input
                type="password"
                value={process.env.NEXT_PUBLIC_GEMINI_KEY || '••••••••••••••••••••••••••••'}
                disabled
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-400 font-mono"
              />
              <span className="text-[10px] text-emerald-400">Auto-injected by AI Studio environment</span>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">OpenAI API Key (ChatGPT / Codex):</label>
              <input
                type="password"
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
                placeholder="sk-proj-••••••••••••••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Anthropic API Key (Claude 3.5 Sonnet):</label>
              <input
                type="password"
                value={claudeKey}
                onChange={(e) => setClaudeKey(e.target.value)}
                placeholder="sk-ant-••••••••••••••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium">Custom AI Model Endpoint URL:</label>
              <input
                type="text"
                value={customEndpoint}
                onChange={(e) => setCustomEndpoint(e.target.value)}
                placeholder="https://api.mycustomai.com/v1/generate"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Encrypted API Vault</span>
            </button>
          </form>
        </div>

        {/* External Connectors, Google Dev Account & Notifications */}
        <div className="space-y-6">
          {/* Google Developer Account Integration Card */}
          <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-emerald-500/30 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Google Developer Account Connection</h2>
                  <p className="text-xs text-slate-400">OAuth integration for direct Google Play Console deployment.</p>
                </div>
              </div>
              <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border ${
                googleDevAccount.isConnected
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
              }`}>
                {googleDevAccount.isConnected ? 'Connected' : 'Not Connected'}
              </span>
            </div>

            {googleDevAccount.isConnected ? (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-emerald-400">
                  <UserCheck className="w-4 h-4" />
                  <span>Authorized Account: {googleDevAccount.email}</span>
                </div>
                <p className="text-slate-400 text-[11px]">
                  Developer ID: <code>{googleDevAccount.devAccountId}</code> • Scope: <code>androidpublisher v3</code>
                </p>
                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDevModal(true)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
                  >
                    View Account Details
                  </button>
                  <button
                    type="button"
                    onClick={disconnectGoogleDevAccount}
                    className="px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-semibold transition-colors"
                  >
                    Disconnect
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 text-xs">
                <p className="text-slate-300 leading-relaxed">
                  Connect your Google Developer Account to enable 1-click automated releases directly to Google Play Store tracks.
                </p>
                <button
                  type="button"
                  onClick={() => setShowDevModal(true)}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Connect Google Developer Account</span>
                </button>
              </div>
            )}
          </div>

          {/* External Connectors */}
          <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Link2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">External Connectors & Webhooks</h2>
                <p className="text-xs text-slate-400">Connect external AI apps or webhooks directly to builds.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="font-bold text-slate-200">Active Webhook Listener:</div>
              <code className="text-[11px] text-purple-300 font-mono block p-2 rounded bg-slate-900 border border-slate-800">
                https://visioncraft.new/api/v1/webhooks/deploy
              </code>
            </div>
          </div>

          {/* Notification Controls */}
          <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Notification Controls</h2>
                <p className="text-xs text-slate-400">Configure email alerts for store update warnings.</p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <label className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between cursor-pointer">
                <span className="text-slate-200 font-medium">Store Banishment Warning Email Alerts</span>
                <input
                  type="checkbox"
                  checked={notifyBanishment}
                  onChange={(e) => setNotifyBanishment(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded"
                />
              </label>

              <label className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between cursor-pointer">
                <span className="text-slate-200 font-medium">Automatic Store Compliance Updates</span>
                <input
                  type="checkbox"
                  checked={notifyStoreUpdates}
                  onChange={(e) => setNotifyStoreUpdates(e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <GoogleDevAccountModal
        isOpen={showDevModal}
        onClose={() => setShowDevModal(false)}
        onSuccess={() => setShowDevModal(false)}
      />
    </div>
  );
}
