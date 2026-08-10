'use client';

import React, { useState } from 'react';
import { useVisionCraftStore } from '@/lib/store';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  Key,
  X,
  Sparkles,
  ExternalLink,
  Smartphone,
  AlertCircle,
  Mail,
  UserCheck
} from 'lucide-react';

interface GoogleDevAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function GoogleDevAccountModal({
  isOpen,
  onClose,
  onSuccess,
}: GoogleDevAccountModalProps) {
  const { googleDevAccount, connectGoogleDevAccount, disconnectGoogleDevAccount } =
    useVisionCraftStore();

  const [authMethod, setAuthMethod] = useState<'oauth' | 'service_account'>('oauth');
  const [emailInput, setEmailInput] = useState('dev.publisher@gmail.com');
  const [devAccountIdInput, setDevAccountIdInput] = useState('PUB-903821049281');
  const [jsonKeyInput, setJsonKeyInput] = useState('');
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [consentGranted, setConsentGranted] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentGranted) {
      setErrorMsg('You must grant the requested Google Play Console publishing scopes to proceed.');
      return;
    }

    if (authMethod === 'service_account' && !jsonKeyInput.trim()) {
      setErrorMsg('Please paste a valid Google Play Service Account JSON key.');
      return;
    }

    setIsAuthorizing(true);
    setErrorMsg(null);

    setTimeout(() => {
      connectGoogleDevAccount({
        email: authMethod === 'oauth' ? emailInput : 'service-account@gcp-play-console.iam.gserviceaccount.com',
        devAccountId: devAccountIdInput,
        authMethod,
      });
      setIsAuthorizing(false);
      if (onSuccess) {
        onSuccess();
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-xl rounded-2xl bg-[#0F0F13] border border-[#222228] shadow-2xl overflow-hidden flex flex-col text-[#E0E0E6]">
        {/* Modal Header */}
        <div className="p-5 border-b border-[#222228] flex items-center justify-between bg-[#14141A]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>Google Developer Account Access</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  Play Console API
                </span>
              </h2>
              <p className="text-xs opacity-60">
                Grant permission to automate Android App Bundle (.aab) releases to Google Play Store.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh]">
          {/* Active Connection Banner */}
          {googleDevAccount.isConnected ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <UserCheck className="w-4 h-4" />
                  <span>Google Developer Account Connected</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-300">
                  Scope: androidpublisher v3
                </span>
              </div>

              <div className="text-xs space-y-1 opacity-90">
                <div><strong className="text-white">Account Email:</strong> {googleDevAccount.email}</div>
                <div><strong className="text-white">Developer ID:</strong> {googleDevAccount.devAccountId}</div>
                <div>
                  <strong className="text-white">Granted At:</strong>{' '}
                  {googleDevAccount.grantedAt ? new Date(googleDevAccount.grantedAt).toLocaleString() : 'Active'}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (onSuccess) onSuccess();
                  }}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow"
                >
                  Proceed to Play Store Publishing
                </button>
                <button
                  type="button"
                  onClick={disconnectGoogleDevAccount}
                  className="px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-semibold transition-all"
                >
                  Disconnect Account
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAuthorize} className="space-y-5">
              {/* Scope Explanation Card */}
              <div className="p-4 rounded-xl bg-[#1A1A22] border border-[#2A2A35] space-y-3 text-xs">
                <div className="flex items-center gap-2 font-bold text-indigo-300">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Requested Permission Scope:</span>
                </div>

                <div className="p-2.5 rounded bg-[#0F0F13] font-mono text-[11px] text-cyan-300 border border-[#222228] flex items-center justify-between">
                  <span>https://www.googleapis.com/auth/androidpublisher</span>
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                </div>

                <ul className="space-y-1.5 opacity-80 list-disc list-inside text-[11px]">
                  <li>Direct upload of signed Android App Bundles (.aab) to Google Play Console.</li>
                  <li>Automatic configuration of Production, Beta, Alpha, & Internal testing tracks.</li>
                  <li>Automated release notes publishing and status tracking.</li>
                </ul>
              </div>

              {/* Authorization Method Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold opacity-70 uppercase tracking-wider block">
                  Select Access Credentials Type:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAuthMethod('oauth')}
                    className={`p-3 rounded-lg border text-xs font-semibold flex items-center gap-2 transition-all ${
                      authMethod === 'oauth'
                        ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300'
                        : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                    <span>Google OAuth 2.0 Sign-In</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAuthMethod('service_account')}
                    className={`p-3 rounded-lg border text-xs font-semibold flex items-center gap-2 transition-all ${
                      authMethod === 'service_account'
                        ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300'
                        : 'bg-[#1A1A22] border-[#2A2A35] text-slate-400 hover:text-white'
                    }`}
                  >
                    <Key className="w-4 h-4" />
                    <span>Service Account JSON Key</span>
                  </button>
                </div>
              </div>

              {/* OAuth Form Fields */}
              {authMethod === 'oauth' ? (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300">
                      Google Play Console Account Email:
                    </label>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      required
                      placeholder="developer@gmail.com"
                      className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300">
                      Google Play Developer Account ID:
                    </label>
                    <input
                      type="text"
                      value={devAccountIdInput}
                      onChange={(e) => setDevAccountIdInput(e.target.value)}
                      placeholder="PUB-89320491823"
                      className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">
                    Paste Google Play Console Service Account JSON Key:
                  </label>
                  <textarea
                    rows={4}
                    value={jsonKeyInput}
                    onChange={(e) => setJsonKeyInput(e.target.value)}
                    placeholder='{ "type": "service_account", "project_id": "play-console", "private_key": "-----BEGIN PRIVATE KEY-----..." }'
                    className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg p-3 text-xs text-white font-mono focus:outline-none focus:border-indigo-500 resize-y"
                  />
                </div>
              )}

              {/* Explicit Scope Confirmation Checkbox */}
              <label className="p-3 rounded-lg bg-[#1A1A22] border border-[#2A2A35] flex items-start gap-2.5 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={consentGranted}
                  onChange={(e) => setConsentGranted(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-indigo-500 rounded"
                />
                <span className="text-slate-300 leading-relaxed">
                  I authorize VisionCraft to access my Google Developer Account and perform Play Store publishing operations on my behalf.
                </span>
              </label>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Submit Authorization Button */}
              <button
                type="submit"
                disabled={isAuthorizing}
                className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isAuthorizing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Authorizing Google Developer Account...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Authorize Google Developer Account</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
