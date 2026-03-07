'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Nav from '@/components/Nav';
import { STATE_LAWS } from '@/lib/state-laws';
import { DEMO_CASES } from '@/lib/demo-data';

function DemandLetterContent() {
  const searchParams = useSearchParams();
  const caseId = searchParams.get('case');
  const demoCase = caseId ? DEMO_CASES.find(c => c.id === caseId) : null;

  const [form, setForm] = useState({
    yourName: demoCase ? 'Alex Johnson' : '',
    yourAddress: demoCase ? '1234 Oak Street, Los Angeles, CA 90001' : '',
    defendantName: demoCase?.defendant || '',
    defendantAddress: demoCase ? '5678 Maple Ave, Los Angeles, CA 90002' : '',
    amount: demoCase?.amount.toString() || '',
    state: demoCase?.state || '',
    description: demoCase?.notes || '',
    deadlineDays: '14',
    dateOfIncident: demoCase?.createdAt || '',
  });
  const [generated, setGenerated] = useState(false);

  const law = form.state ? STATE_LAWS[form.state] : null;
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const deadlineDate = new Date(Date.now() + parseInt(form.deadlineDays) * 86400000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  function handlePrint() {
    window.print();
  }

  if (generated && law) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="print:hidden"><Nav isAuth /></div>
        <main className="flex-1 max-w-3xl mx-auto px-4 py-8 w-full">
          <div className="print:hidden flex items-center justify-between mb-6">
            <button onClick={() => setGenerated(false)} className="text-sm text-slate-400 hover:text-white">← Edit Letter</button>
            <div className="flex gap-3">
              <button onClick={handlePrint} className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-5 py-2 rounded-lg text-sm transition-colors">
                🖨️ Print / Save PDF
              </button>
            </div>
          </div>

          {/* The Letter */}
          <div className="bg-white text-black rounded-xl p-8 md:p-12 print:p-0 print:rounded-none print:shadow-none shadow-xl font-serif leading-relaxed text-[15px]">
            <div className="text-right mb-8">
              <div className="font-bold">{form.yourName}</div>
              <div>{form.yourAddress}</div>
              <div className="mt-2">{today}</div>
            </div>

            <div className="mb-8">
              <div>SENT VIA CERTIFIED MAIL</div>
              <div className="mt-2">{form.defendantName}</div>
              <div>{form.defendantAddress}</div>
            </div>

            <div className="font-bold text-center text-lg mb-6 underline tracking-wide">
              FORMAL DEMAND FOR PAYMENT
            </div>

            <div className="space-y-4">
              <p>Dear {form.defendantName},</p>

              <p>
                This letter constitutes a formal demand for payment of <strong>${parseFloat(form.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong> owed 
                to me for the matter described below.
              </p>

              <p className="bg-gray-50 border-l-4 border-gray-300 p-4 text-sm italic">
                {form.description}
              </p>

              <p>
                Despite prior attempts to resolve this matter amicably, payment has not been received. 
                I am therefore providing you with this formal written demand as required before initiating legal action.
              </p>

              <p>
                Please be advised of the following:
              </p>

              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Pursuant to the laws of <strong>{law.state}</strong>, I am entitled to recover the amount of 
                  ${parseFloat(form.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })} plus applicable court costs and filing fees.
                </li>
                <li>
                  The applicable court for this matter is the <strong>{law.courtName}</strong>, which has 
                  jurisdiction over claims up to <strong>${law.smallClaimsLimit.toLocaleString()}</strong>.
                </li>
                <li>
                  The statute of limitations for this type of claim in {law.state} is <strong>{law.statuteOfLimitations.written} years</strong> for 
                  written agreements and <strong>{law.statuteOfLimitations.oral} years</strong> for oral agreements.
                </li>
                {law.demandLetterRequired && (
                  <li>
                    <strong>{law.state} law requires</strong> that a written demand be made before filing a small claims action. 
                    This letter satisfies that requirement.
                  </li>
                )}
              </ul>

              <p className="font-bold">
                DEMAND: I hereby demand full payment of ${parseFloat(form.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })} within 
                {' '}{form.deadlineDays} days of your receipt of this letter (no later than {deadlineDate}).
              </p>

              <p>
                If payment is not received by the above deadline, I intend to file a claim in {law.courtName} without 
                further notice. Filing fees ({law.filingFee}) and service costs will be added to the amount sought.
              </p>

              <p>
                Payment may be made via certified check, cashier&apos;s check, or electronic transfer. Please contact 
                me to arrange payment details.
              </p>

              <p>
                I prefer to resolve this matter without court involvement. However, I am prepared to pursue all 
                available legal remedies if necessary.
              </p>

              <div className="mt-8">
                <p>Sincerely,</p>
                <div className="mt-8 border-b border-black w-64"></div>
                <div className="mt-2 font-bold">{form.yourName}</div>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-gray-200 text-xs text-gray-400 italic print:hidden">
              Generated by ClaimKit — claimkit.app — This is legal information, not legal advice.
            </div>
          </div>

          <div className="print:hidden mt-6 bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
            <h3 className="text-amber-400 font-bold text-sm mb-2">📬 How to Send This Letter</h3>
            <ol className="text-sm text-slate-400 space-y-1 list-decimal pl-4">
              <li>Print or save as PDF using the button above</li>
              <li>Send via <strong className="text-white">Certified Mail with Return Receipt</strong> (USPS)</li>
              <li>Keep a copy of the letter, the certified mail receipt, and the return receipt card</li>
              <li>These become evidence if you need to file in court</li>
              <li>Mark the deadline ({deadlineDate}) on your calendar</li>
            </ol>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Nav isAuth />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold mb-2">📨 Demand Letter Generator</h1>
        <p className="text-slate-400 text-sm mb-8">Generate a professional, state-specific demand letter in 2 minutes. Lawyers charge $200+ for this.</p>

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Your Full Name</label>
              <input value={form.yourName} onChange={e => update('yourName', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Your legal name" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Your Address</label>
              <input value={form.yourAddress} onChange={e => update('yourAddress', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Full mailing address" />
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <h3 className="text-sm font-semibold mb-3">Who Owes You Money?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Their Name / Business Name</label>
                <input value={form.defendantName} onChange={e => update('defendantName', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Person or company name" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Their Address</label>
                <input value={form.defendantAddress} onChange={e => update('defendantAddress', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" placeholder="Full mailing address" />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <h3 className="text-sm font-semibold mb-3">Case Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Amount Owed ($)</label>
                <input type="number" value={form.amount} onChange={e => update('amount', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none" placeholder="3500" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">State</label>
                <select value={form.state} onChange={e => update('state', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                  <option value="">Select...</option>
                  {Object.entries(STATE_LAWS).map(([code, s]) => <option key={code} value={code}>{s.state}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Payment Deadline (days)</label>
                <select value={form.deadlineDays} onChange={e => update('deadlineDays', e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none">
                  <option value="10">10 days</option>
                  <option value="14">14 days (recommended)</option>
                  <option value="21">21 days</option>
                  <option value="30">30 days</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Describe What Happened</label>
              <textarea value={form.description} onChange={e => update('description', e.target.value)} rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 outline-none resize-none" placeholder="Explain the situation: what was agreed, what happened, why you're owed money..." />
            </div>
          </div>

          {law && parseFloat(form.amount) > law.smallClaimsLimit && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-sm">
              <span className="text-red-400 font-semibold">⚠️ Amount exceeds {law.state}&apos;s small claims limit of ${law.smallClaimsLimit.toLocaleString()}.</span>
              <span className="text-slate-400 ml-1">You can still send a demand letter, but may need regular civil court to file.</span>
            </div>
          )}

          <button 
            onClick={() => setGenerated(true)} 
            disabled={!form.yourName || !form.defendantName || !form.amount || !form.state || !form.description}
            className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-900 font-bold py-3 rounded-xl transition-colors text-lg"
          >
            Generate Demand Letter
          </button>

          <p className="text-xs text-slate-500 text-center">
            💡 A demand letter settles 30-50% of disputes without court. It also serves as evidence of good faith if you do file.
          </p>
        </div>
      </main>
    </div>
  );
}

export default function DemandLetterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <DemandLetterContent />
    </Suspense>
  );
}
