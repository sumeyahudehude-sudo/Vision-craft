'use client';

import React, { useState } from 'react';
import { useVisionCraftStore } from '@/lib/store';
import { 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  PieChart, 
  Calendar, 
  CheckCircle2, 
  Building, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

export default function RevenuePage() {
  const { telemetry, updateRevenue } = useVisionCraftStore();

  const [simulatedEarning, setSimulatedEarning] = useState('150.00');
  const [notification, setNotification] = useState<string | null>(null);

  const handleSimulateInAppPurchase = () => {
    const val = parseFloat(simulatedEarning) || 100;
    updateRevenue(val);
    setNotification(`Simulated In-App Purchase of $${val.toFixed(2)} recorded! Platform fee: $${(val * 0.3).toFixed(2)}, Net Earnings: $${(val * 0.7).toFixed(2)}`);
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 text-slate-100">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
          <DollarSign className="w-3.5 h-3.5 text-amber-400" />
          <span>Real-Time Earnings & Infrastructure Telemetry</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Income & Revenue Tracker
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Monitor total gross income generated across Web & Mobile apps with transparent 30% platform infrastructure split calculations.
        </p>
      </div>

      {notification && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* Revenue Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Gross Income */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2 shadow-xl">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Income Generated</div>
          <div className="text-3xl font-extrabold text-white">${telemetry.grossIncome.toFixed(2)}</div>
          <p className="text-[11px] text-slate-500">Total ads, subscriptions, & in-app purchases</p>
        </div>

        {/* Platform Infrastructure Deduction */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2 shadow-xl">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Platform Infra Deduction (30%)</div>
          <div className="text-3xl font-extrabold text-amber-400">
            -${(telemetry.grossIncome * telemetry.platformFeeRate).toFixed(2)}
          </div>
          <p className="text-[11px] text-slate-500">Covers Cloud Run, Gemini AI synthesis, & CDN hosting</p>
        </div>

        {/* Net Income Remaining */}
        <div className="p-6 rounded-3xl bg-gradient-to-b from-emerald-950/60 to-slate-900 border border-emerald-500/30 space-y-2 shadow-xl">
          <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Net User Earnings (70%)</div>
          <div className="text-3xl font-extrabold text-emerald-400">${telemetry.netIncome.toFixed(2)}</div>
          <p className="text-[11px] text-emerald-200/70">Scheduled for payout via {telemetry.payoutMethod}</p>
        </div>
      </div>

      {/* Detailed Telemetry & Payout Schedules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Payout History & Transaction Log</span>
            </h2>
            <span className="text-xs font-mono text-slate-400">Next Payout: {telemetry.nextPayoutDate}</span>
          </div>

          <div className="space-y-3">
            {telemetry.history.map((tx) => (
              <div key={tx.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{tx.appName}</div>
                  <div className="text-slate-400 text-[11px] font-mono">
                    {tx.date} • Type: <span className="uppercase text-indigo-300">{tx.type}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-emerald-400">+${tx.amount.toFixed(2)}</div>
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.2 rounded ${
                    tx.status === 'paid' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Simulate Revenue & Payout Settings */}
        <div className="p-6 md:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Simulate In-App Telemetry
            </h2>

            <div className="space-y-2 text-xs">
              <label className="text-slate-300 font-medium">Transaction Amount ($):</label>
              <input
                type="number"
                value={simulatedEarning}
                onChange={(e) => setSimulatedEarning(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-white font-mono"
              />
            </div>

            <button
              onClick={handleSimulateInAppPurchase}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <DollarSign className="w-4 h-4" />
              <span>Simulate In-App Purchase</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs text-slate-400">
            <div className="font-bold text-slate-200">Payout Schedule Info:</div>
            <p className="leading-relaxed">
              Earnings are calculated continuously and paid out bi-weekly on the 1st and 15th directly via Stripe Connect.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
