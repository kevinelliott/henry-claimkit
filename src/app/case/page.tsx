'use client';

import { useState } from 'react';
import Nav from '@/components/Nav';
import { STATE_LAWS, CASE_TYPES } from '@/lib/state-laws';
import Link from 'next/link';

export default function NewCasePage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: '', defendant: '', amount: '', state: '', caseType: '',
    dateOfIncident: '', description: '', hasContract: '', hasEvidence: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));
  const law = form.state ? STATE_LAWS[form.state] : null;

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Nav isAuth />
        <main className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-lg text-center">
            <div className="text-5xl mb-4">⚖️</div>
            <h1 className="text-2xl font-bold mb-3">Case Created!</h1>
            <p className="text-slate-400 mb-6">Your case against <strong className="text-white">{form.defendant}</strong> for <strong className="text-amber-400">${parseFloat(form.amount).toLocaleString()}</strong> is now being tracked.</p>
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 mb-6 text-left text-sm space-y-2">
              <div className="flex justify-between"><span className="text-slate-400">Next step:</span><span className="text-amber-400 font-semibold">Send Demand Letter</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Court:</span><span>{law?.courtName}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Filing fee:</span><span>{law?.filingFee}</span></div>
            </div>
            <div className="flex gap-3 justify-center">
              <Link href="/demand-letter" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">
                📨 Generate Demand Letter
              </Link>
              <Link href="/dashboard" className="border border-slate-700 hover:border-slate-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">
                View Dashboard
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Nav isAuth />
      <main className="flex-1 max-w-2xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold mb-2">+ New Case</h1>
        <p className="text-slate-400 text-sm mb-6">Tell us about your dispute. We&apos;ll guide you through the process.</p>

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className={`flex-1 h-1.5 rounded-full ${s <= step ? 'bg-amber-500' : 'bg-slate-800'}`} />
          ))}
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg mb-1">Who owes you money?</h2>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Case Title</label>
                <input value={form.title} onChange={e => update('title', e.target.value)} placeholder="e.g. Kitchen Renovation Dispute" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Defendant (Person or Business Name)</label>
                <input value={form.defendant} onChange={e => update('defendant', e.target.value)} placeholder="e.g. ABC Contractors LLC" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Amount Owed ($)</label>
                  <input type="number" value={form.amount} onChange={e => update('amount', e.target.value)} placeholder="3500" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Your State</label>
                  <select value={form.state} onChange={e => update('state', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                    <option value="">Select...</option>
                    {Object.entries(STATE_LAWS).map(([code, s]) => <option key={code} value={code}>{s.state}</option>)}
                  </select>
                </div>
              </div>
              {law && parseFloat(form.amount) > law.smallClaimsLimit && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-sm text-red-400">
                  ⚠️ Exceeds {law.state}&apos;s limit of ${law.smallClaimsLimit.toLocaleString()}. You may need to reduce your claim or file in regular civil court.
                </div>
              )}
              <button onClick={() => setStep(2)} disabled={!form.title || !form.defendant || !form.amount || !form.state} className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-900 font-bold py-2.5 rounded-lg transition-colors">
                Continue →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg mb-1">What happened?</h2>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Type of Dispute</label>
                <select value={form.caseType} onChange={e => update('caseType', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                  <option value="">Select type...</option>
                  {CASE_TYPES.map(t => <option key={t.id} value={t.id}>{t.icon} {t.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Date of Incident</label>
                <input type="date" value={form.dateOfIncident} onChange={e => update('dateOfIncident', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Describe What Happened</label>
                <textarea value={form.description} onChange={e => update('description', e.target.value)} rows={4} placeholder="Explain the dispute in detail..." className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none resize-none" />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="border border-slate-700 hover:border-slate-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">← Back</button>
                <button onClick={() => setStep(3)} disabled={!form.caseType || !form.description} className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-900 font-bold py-2.5 rounded-lg transition-colors">Continue →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg mb-1">What evidence do you have?</h2>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Do you have a written contract or agreement?</label>
                <select value={form.hasContract} onChange={e => update('hasContract', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                  <option value="">Select...</option>
                  <option value="yes">Yes — signed contract, invoice, receipt, or written agreement</option>
                  <option value="no">No — verbal or informal agreement only</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Do you have supporting evidence?</label>
                <select value={form.hasEvidence} onChange={e => update('hasEvidence', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                  <option value="">Select...</option>
                  <option value="yes">Yes — texts, emails, photos, receipts, etc.</option>
                  <option value="no">No — little to no documentation</option>
                </select>
              </div>
              {law && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-sm space-y-1">
                  <div className="flex justify-between"><span className="text-slate-400">Court:</span><span>{law.courtName}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Filing fee:</span><span>{law.filingFee}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Claim limit:</span><span>${law.smallClaimsLimit.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-slate-400">Hearing timeline:</span><span>{law.hearingTimeline}</span></div>
                </div>
              )}
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="border border-slate-700 hover:border-slate-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">← Back</button>
                <button onClick={() => setSubmitted(true)} disabled={!form.hasContract || !form.hasEvidence} className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-900 font-bold py-2.5 rounded-lg transition-colors">Create Case ⚖️</button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
