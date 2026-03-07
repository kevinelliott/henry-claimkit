'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { STATE_LAWS } from '@/lib/state-laws';

function FilingGuideContent() {
  const searchParams = useSearchParams();
  const initialState = searchParams.get('state') || '';
  const [state, setState] = useState(initialState);
  const law = state ? STATE_LAWS[state] : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Nav isAuth />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold mb-2">📋 State Filing Guide</h1>
        <p className="text-slate-400 text-sm mb-6">Step-by-step instructions for filing your small claims case. Select your state below.</p>

        <div className="mb-8">
          <select value={state} onChange={e => setState(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none w-full max-w-xs">
            <option value="">Select your state...</option>
            {Object.entries(STATE_LAWS).map(([code, s]) => <option key={code} value={code}>{s.state}</option>)}
          </select>
        </div>

        {law && (
          <div className="space-y-6">
            {/* State Overview */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4 text-amber-400">{law.state} Small Claims Court</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <span className="text-slate-400 text-xs block mb-1">Court Name</span>
                  <span className="font-semibold text-sm">{law.courtName}</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <span className="text-slate-400 text-xs block mb-1">Maximum Claim</span>
                  <span className="font-bold text-amber-400 text-lg">${law.smallClaimsLimit.toLocaleString()}</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <span className="text-slate-400 text-xs block mb-1">Filing Fee</span>
                  <span className="font-semibold">{law.filingFee}</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <span className="text-slate-400 text-xs block mb-1">Lawyers Allowed?</span>
                  <span className={`font-semibold ${law.lawyerAllowed ? 'text-amber-400' : 'text-emerald-400'}`}>{law.lawyerAllowed ? 'Yes' : 'No — Pro Se Only'}</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <span className="text-slate-400 text-xs block mb-1">Can Appeal?</span>
                  <span className="font-semibold">{law.appealable ? 'Yes' : 'No — Decision is Final'}</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-3">
                  <span className="text-slate-400 text-xs block mb-1">Typical Timeline</span>
                  <span className="font-semibold">{law.hearingTimeline}</span>
                </div>
              </div>
            </div>

            {/* Statute of Limitations */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="font-bold mb-3">⏳ Statute of Limitations ({law.state})</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center bg-slate-800/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-amber-400">{law.statuteOfLimitations.written} yrs</div>
                  <div className="text-slate-400 text-xs mt-1">Written Contracts</div>
                </div>
                <div className="text-center bg-slate-800/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-amber-400">{law.statuteOfLimitations.oral} yrs</div>
                  <div className="text-slate-400 text-xs mt-1">Oral Agreements</div>
                </div>
                <div className="text-center bg-slate-800/50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-amber-400">{law.statuteOfLimitations.property} yrs</div>
                  <div className="text-slate-400 text-xs mt-1">Property Damage</div>
                </div>
              </div>
              <p className="text-xs text-red-400 mt-3">⚠️ If your statute of limitations has expired, you CANNOT file. This is a hard deadline.</p>
            </div>

            {/* Step by Step */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="font-bold mb-4">📋 Step-by-Step Filing Checklist</h3>
              <div className="space-y-4">
                {[
                  { step: 1, title: 'Send a Demand Letter (Before Filing)', desc: `${law.demandLetterRequired ? '⚠️ REQUIRED in ' + law.state + '.' : 'Recommended but not legally required in ' + law.state + '.'} A demand letter often resolves the dispute without court. It also shows the judge you tried to resolve things first.`, action: 'Use ClaimKit\'s Demand Letter Generator →' },
                  { step: 2, title: 'Verify Eligibility', desc: `Confirm your claim is within the ${law.state} limit of $${law.smallClaimsLimit.toLocaleString()}. If your claim exceeds this, you can either reduce it to the limit or file in regular civil court.`, action: 'Use the Case Calculator' },
                  { step: 3, title: 'Locate Your Court', desc: `File at the ${law.courtName} in the county where the defendant lives or where the dispute occurred. Check your county\'s website for the exact address and office hours.`, action: 'Search "[your county] small claims court" online' },
                  { step: 4, title: 'Complete Filing Forms', desc: `Most courts provide plaintiff\'s claim forms online or at the clerk\'s office. You\'ll need: defendant\'s full legal name, their address, the amount you\'re claiming, and a brief description of why.`, action: 'Get forms from your county court website' },
                  { step: 5, title: 'Pay the Filing Fee', desc: `Filing fee in ${law.state}: ${law.filingFee}. You can usually request a fee waiver if you have low income. The filing fee is added to what the defendant owes you if you win.`, action: 'Bring payment to clerk\'s office' },
                  { step: 6, title: 'Serve the Defendant', desc: `${law.serviceMethod}. You CANNOT serve the papers yourself. Service must be completed before your court date. Keep the proof of service — you\'ll need it.`, action: 'Arrange service through court or process server' },
                  { step: 7, title: 'Prepare Your Evidence', desc: 'Organize all evidence: contracts, invoices, text messages, emails, photos, receipts. Make 3 copies of everything (for you, the defendant, and the judge). Practice explaining your case in 5 minutes or less.', action: 'Print and organize evidence packages' },
                  { step: 8, title: 'Attend Your Hearing', desc: `Arrive 15 minutes early. Dress professionally. Address the judge as "Your Honor." Present your case calmly and factually. ${law.lawyerAllowed ? 'The defendant may bring a lawyer.' : 'Attorneys are NOT allowed — you represent yourself.'}`, action: 'Bring all evidence and copies to court' },
                ].map(s => (
                  <div key={s.step} className="flex gap-4">
                    <div className="flex-none w-8 h-8 bg-amber-500 text-slate-900 rounded-full flex items-center justify-center text-sm font-bold">{s.step}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{s.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">{s.desc}</p>
                      <p className="text-xs text-amber-400 mt-1.5 font-medium">→ {s.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Notes */}
            {law.specialNotes && (
              <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-6">
                <h3 className="font-bold mb-2 text-amber-400">💡 Important Notes for {law.state}</h3>
                <p className="text-sm text-slate-300">{law.specialNotes}</p>
              </div>
            )}

            {/* Print Button */}
            <div className="flex gap-3">
              <button onClick={() => window.print()} className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors">
                🖨️ Print Filing Guide
              </button>
            </div>
          </div>
        )}

        {!law && (
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-12 text-center">
            <div className="text-4xl mb-3">📋</div>
            <h3 className="text-lg font-bold mb-2">Select Your State</h3>
            <p className="text-slate-400 text-sm">Choose your state above to see the complete filing guide with exact court names, fees, and step-by-step instructions.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function FilingGuidePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <FilingGuideContent />
    </Suspense>
  );
}
