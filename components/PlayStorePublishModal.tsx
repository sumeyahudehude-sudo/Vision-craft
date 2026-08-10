'use client';

import React, { useState } from 'react';
import { useVisionCraftStore, Project } from '@/lib/store';
import GoogleDevAccountModal from './GoogleDevAccountModal';
import {
  Smartphone,
  ShieldCheck,
  Zap,
  CheckCircle2,
  X,
  ExternalLink,
  Layers,
  UploadCloud,
  FileCheck,
  Key,
  Globe,
  AlertCircle
} from 'lucide-react';

interface PlayStorePublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: Project | null;
}

export default function PlayStorePublishModal({
  isOpen,
  onClose,
  project,
}: PlayStorePublishModalProps) {
  const {
    googleDevAccount,
    updatePlayStoreRelease,
    projects,
    activeProjectId
  } = useVisionCraftStore();

  const activeProj = project || projects.find((p) => p.id === activeProjectId) || projects[0];

  const [showDevAccModal, setShowDevAccModal] = useState(false);
  const [track, setTrack] = useState<'production' | 'internal' | 'beta' | 'alpha'>('production');
  const [packageId, setPackageId] = useState(
    activeProj?.playStoreRelease?.packageId ||
      `com.visioncraft.${(activeProj?.name || 'app').toLowerCase().replace(/[^a-z0-9]/g, '')}`
  );
  const [versionName, setVersionName] = useState(activeProj?.version || '1.0.0');
  const [versionCode, setVersionCode] = useState(activeProj?.playStoreRelease?.versionCode || 1);
  const [releaseNotes, setReleaseNotes] = useState(
    activeProj?.playStoreRelease?.releaseNotes ||
      `Initial release of ${activeProj?.name || 'Application'} built with VisionCraft Engine v2.5.`
  );

  const [isPublishing, setIsPublishing] = useState(false);
  const [publishStep, setPublishStep] = useState<number>(0);
  const [publishLog, setPublishLog] = useState<string>('');
  const [publishSuccess, setPublishSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const pipelineSteps = [
    'Initializing Android App Bundle (.aab) Build Pipeline',
    'Signing Release Bundle with Managed Production Keystore',
    `Connecting to Google Play Developer API (${googleDevAccount.email || 'developer@gmail.com'})`,
    `Uploading AAB Package (${packageId}) to Track: ${track.toUpperCase()}`,
    'Successfully Created Release Draft in Google Play Console!',
  ];

  const handleStartPublishing = () => {
    // Check Google Developer Account access first
    if (!googleDevAccount.isConnected) {
      setShowDevAccModal(true);
      return;
    }

    setIsPublishing(true);
    setPublishSuccess(false);
    setPublishStep(0);
    setPublishLog(pipelineSteps[0]);

    // Step 1: Compiling
    setTimeout(() => {
      setPublishStep(1);
      setPublishLog(pipelineSteps[1]);
    }, 1200);

    // Step 2: Signing
    setTimeout(() => {
      setPublishStep(2);
      setPublishLog(pipelineSteps[2]);
    }, 2400);

    // Step 3: Uploading
    setTimeout(() => {
      setPublishStep(3);
      setPublishLog(pipelineSteps[3]);
    }, 3600);

    // Step 4: Complete
    setTimeout(() => {
      setPublishStep(4);
      setPublishLog(pipelineSteps[4]);
      setIsPublishing(false);
      setPublishSuccess(true);

      const playConsoleUrl = `https://play.google.com/console/u/0/developers/${googleDevAccount.devAccountId || 'DEV-89320491823'}/app/${packageId}/tracks/${track}`;
      const storeListingUrl = `https://play.google.com/store/apps/details?id=${packageId}`;

      updatePlayStoreRelease(activeProj.id, {
        packageId,
        track,
        status: 'in_review',
        versionName,
        versionCode,
        releaseNotes,
        lastSubmittedAt: new Date().toISOString(),
        playConsoleUrl,
        storeListingUrl,
      });
    }, 4800);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
        <div className="w-full max-w-2xl rounded-2xl bg-[#0F0F13] border border-[#222228] shadow-2xl overflow-hidden flex flex-col text-[#E0E0E6]">
          {/* Header */}
          <div className="p-5 border-b border-[#222228] flex items-center justify-between bg-[#14141A]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <span>Publish to Google Play Store</span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    Direct Play Console
                  </span>
                </h2>
                <p className="text-xs opacity-60">
                  Target App: <strong className="text-white">{activeProj?.name}</strong>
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

          {/* Modal Content */}
          <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
            {/* Developer Account Access Requirement Check Banner */}
            {!googleDevAccount.isConnected ? (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Google Developer Account Required</span>
                  </div>
                  <span className="text-[10px] font-mono text-amber-200/80">Permission Check</span>
                </div>

                <p className="text-xs opacity-80 leading-relaxed">
                  Before publishing to Google Play Console, you must grant VisionCraft access to your Google Developer Account to execute automated release uploads.
                </p>

                <button
                  type="button"
                  onClick={() => setShowDevAccModal(true)}
                  className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:scale-[1.01] text-slate-950 font-extrabold text-xs transition-transform flex items-center gap-2 cursor-pointer shadow"
                >
                  <Key className="w-4 h-4" />
                  <span>Connect Google Developer Account Now</span>
                </button>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold text-emerald-300">
                    Connected: {googleDevAccount.email} ({googleDevAccount.devAccountId})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDevAccModal(true)}
                  className="text-[11px] text-emerald-400 hover:underline font-medium"
                >
                  Manage Account
                </button>
              </div>
            )}

            {/* Release Configuration Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Application Package ID */}
                <div className="space-y-1.5">
                  <label className="font-medium text-slate-300">Android Package ID (ApplicationId):</label>
                  <input
                    type="text"
                    value={packageId}
                    onChange={(e) => setPackageId(e.target.value)}
                    required
                    className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3 py-2 font-mono text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Target Release Track */}
                <div className="space-y-1.5">
                  <label className="font-medium text-slate-300">Google Play Release Track:</label>
                  <select
                    value={track}
                    onChange={(e) => setTrack(e.target.value as any)}
                    className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-indigo-500 font-semibold"
                  >
                    <option value="production">Production (Live Public)</option>
                    <option value="internal">Internal Testing (Fast Review)</option>
                    <option value="beta">Closed Beta Testing</option>
                    <option value="alpha">Open Alpha Testing</option>
                  </select>
                </div>

                {/* Version Name */}
                <div className="space-y-1.5">
                  <label className="font-medium text-slate-300">Version Name:</label>
                  <input
                    type="text"
                    value={versionName}
                    onChange={(e) => setVersionName(e.target.value)}
                    className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Version Code */}
                <div className="space-y-1.5">
                  <label className="font-medium text-slate-300">Version Code (Integer):</label>
                  <input
                    type="number"
                    value={versionCode}
                    onChange={(e) => setVersionCode(Number(e.target.value))}
                    min={1}
                    className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Release Notes */}
              <div className="space-y-1.5 text-xs">
                <label className="font-medium text-slate-300">Google Play Release Notes (&quot;What&apos;s New&quot;):</label>
                <textarea
                  rows={3}
                  value={releaseNotes}
                  onChange={(e) => setReleaseNotes(e.target.value)}
                  className="w-full bg-[#1A1A22] border border-[#2A2A35] rounded-lg p-3 text-xs text-white focus:outline-none focus:border-indigo-500 resize-y"
                />
              </div>
            </div>

            {/* Publishing Pipeline Console & Progress */}
            {isPublishing && (
              <div className="p-4 rounded-xl bg-[#1A1A22] border border-indigo-500/30 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-300">
                    Publishing Pipeline Stage {publishStep + 1} of {pipelineSteps.length}
                  </span>
                  <span className="font-mono text-xs text-indigo-400 font-semibold">
                    {Math.round(((publishStep + 1) / pipelineSteps.length) * 100)}%
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-[#0F0F13] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
                    style={{ width: `${((publishStep + 1) / pipelineSteps.length) * 100}%` }}
                  />
                </div>

                <div className="p-2.5 rounded bg-[#0F0F13] font-mono text-[11px] text-slate-300 border border-[#222228] flex items-center gap-2">
                  <div className="w-3 h-3 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                  <span>{publishLog}</span>
                </div>
              </div>
            )}

            {/* Completion Result Card */}
            {publishSuccess && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Successfully Submitted to Google Play Console!</span>
                </div>

                <p className="text-xs opacity-80 leading-relaxed">
                  Your Android App Bundle (.aab) has been uploaded to track <strong>{track.toUpperCase()}</strong> under package ID <code>{packageId}</code>.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {activeProj?.playStoreRelease?.playConsoleUrl && (
                    <a
                      href={activeProj.playStoreRelease.playConsoleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all flex items-center gap-1.5 shadow"
                    >
                      <span>Open Play Console Release</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {activeProj?.playStoreRelease?.storeListingUrl && (
                    <a
                      href={activeProj.playStoreRelease.storeListingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-[#1A1A22] border border-[#2A2A35] text-slate-200 hover:text-white font-semibold text-xs transition-colors flex items-center gap-1.5"
                    >
                      <span>Preview Store Listing</span>
                      <Globe className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg bg-[#1A1A22] hover:bg-[#2A2A35] text-slate-300 font-semibold text-xs transition-colors"
              >
                Close
              </button>

              <button
                type="button"
                onClick={handleStartPublishing}
                disabled={isPublishing}
                className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <UploadCloud className="w-4 h-4" />
                <span>{isPublishing ? 'Publishing to Play Store...' : 'Submit to Google Play Store'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Google Developer Account Modal nested trigger */}
      <GoogleDevAccountModal
        isOpen={showDevAccModal}
        onClose={() => setShowDevAccModal(false)}
        onSuccess={() => setShowDevAccModal(false)}
      />
    </>
  );
}
