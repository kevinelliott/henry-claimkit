'use client';

import { useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { STATE_LAWS, CASE_TYPES } from '@/lib/state-laws';
import Link from 'next/link';

export default function CalculatorPage() {
  const [state, setState] = useState('');
  const [amount, setAmount] = useState('');
  const [caseType, setCaseType] = useState('');
  const [hasContract, setHasContract] = useState('');
  const [hasEvidence, setHasEvidence] = useState('');
  const [sentDemand, setSentDemand] = useState('');

  const law = state ? STATE_LAWS[state] : null;
  const amt = parseFloat(amount) || 0;
  const eligible = law && amt > 0 && amt <= law.smallClaimsLimit;

  // Calculate win probability (simplified)
  let winScore = 50;
  if (hasContract === 'yes') winScore += 15;
  if (hasEvidence === 'yes') winScore += 15;
  if (sentDemand === 'yes') winScore += 10;
  if (caseType === 'security_deposit') winScore += 5; // strong statutory protections
  winScore = Math.min(winScore, 95);

  const totalCost = law ? 75 + 30 : 0; // avg filing + service
  const roi = amt > 0 ? ((amt - totalCost) / totalCost * 100).toFixed(0) : '0';
  const showResults = law && amt > 0 && caseType && hasContract && hasEvidence;

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-12 w-full">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-3">🔍 Case Strength Calculator</h1>
          <p className="text-slate-400 max-w-xl mx-auto">Find out if your case qualifies, estimate your win probability, and calculate the ROI of filing.</p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Your State</label>
              <select value={state} onChange={e => setState(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                <option value="">Select state...</option>
                {Object.entries(STATE_LAWS).map(([code, s]) => <option key={code} value={code}>{s.state}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Amount Owed ($)</label>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="3500" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Type of Dispute</label>
            <select value={caseType} onChange={e => setCaseType(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
              <option value="">Select type...</option>
              {CASE_TYPES.map(t => <option key={t.id} value={t.id}>{t.icon} {t.label}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Do you have a written contract/agreement?</label>
              <select value={hasContract} onChange={e => setHasContract(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                <option value="">Select...</option>
                <option value="yes">Yes</option>
                <option value="no">No — verbal/informal</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Do you have evidence? (texts, emails, receipts)</label>
              <select value={hasEvidence} onChange={e => setHasEvidence(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                <option value="">Select...</option>
                <option value="yes">Yes — I have documentation</option>
                <option value="no">No — mostly verbal</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Have you sent a demand letter?</label>
              <select value={sentDemand} onChange={e => setSentDemand(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                <option value="">Select...</option>
                <option value="yes">Yes</option>
                <option value="no">Not yet</option>
              </select>
            </div>
          </div>
        </div>

        {showResults && law && (
          <div className="mt-8 space-y-6">
            {/* Eligibility */}
            <div className={`rounded-xl p-6 border ${eligible ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{eligible ? '✅' : '⚠️'}</span>
                <span className={`font-bold text-lg ${eligible ? 'text-emerald-400' : 'text-red-400'}`}>
                  {eligible ? `Eligible for Small Claims in ${law.state}` : `Amount exceeds ${law.state}'s $${law.smallClaimsLimit.toLocaleString()} limit`}
                </span>
              </div>
            </div>

            {/* Win Probability */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="font-bold mb-4">📊 Estimated Case Strength</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1 bg-slate-800 rounded-full h-4 overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${winScore >= 70 ? 'bg-emerald-500' : winScore >= 50 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${winScore}%` }}></div>
                </div>
                <span className={`text-xl font-bold ${winScore >= 70 ? 'text-emerald-400' : winScore >= 50 ? 'text-amber-400' : 'text-red-400'}`}>{winScore}%</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className={`rounded-lg p-2 text-center ${hasContract === 'yes' ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                  <span>{hasContract === 'yes' ? '✅' : '❌'}</span> Written Agreement
                </div>
                <div className={`rounded-lg p-2 text-center ${hasEvidence === 'yes' ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                  <span>{hasEvidence === 'yes' ? '✅' : '❌'}</span> Documentation
                </div>
                <div className={`rounded-lg p-2 text-center ${sentDemand === 'yes' ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-amber-500/10 border border-amber-500/20'}`}>
                  <span>{sentDemand === 'yes' ? '✅' : '⚠️'}</span> Demand Letter
                </div>
              </div>
              {sentDemand === 'no' && (
                <div className="mt-4 bg-amber-500/5 border border-amber-500/20 rounded-lg p-3 text-sm">
                  <strong className="text-amber-400">💡 Boost your chances:</strong> <span className="text-slate-300">Sending a demand letter first settles 30-50% of disputes AND increases your case strength with the judge. <Link href="/demand-letter" className="text-amber-400 hover:text-amber-300 underline">Generate one now →</Link></span>
                </div>
              )}
            </div>

            {/* ROI */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="font-bold mb-3">💰 Financial Analysis</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Amount to Recover</div>
                  <div className="text-xl font-bold text-emerald-400">${amt.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Estimated Costs</div>
                  <div className="text-xl font-bold text-red-400">~${totalCost}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Net Recovery</div>
                  <div className="text-xl font-bold text-amber-400">${(amt - totalCost).toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">ROI</div>
                  <div className="text-xl font-bold text-emerald-400">{roi}%</div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-3">* Filing fees are recoverable if you win. Costs based on average filing + service fees for {law.state}.</p>
            </div>

            <div className="text-center">
              <Link href="/auth/login" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 py-3 rounded-xl text-lg transition-colors inline-block">
                Start Your Case Now →
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
