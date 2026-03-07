'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { STATE_LAWS, CASE_TYPES } from '@/lib/state-laws';
import { useState } from 'react';

function CaseCalculator() {
  const [state, setState] = useState('');
  const [amount, setAmount] = useState('');
  const [caseType, setCaseType] = useState('');

  const law = state ? STATE_LAWS[state] : null;
  const amt = parseFloat(amount) || 0;
  const eligible = law && amt > 0 && amt <= law.smallClaimsLimit;
  const overLimit = law && amt > law.smallClaimsLimit;

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
      <h3 className="text-xl font-bold mb-1">🔍 Free Case Eligibility Check</h3>
      <p className="text-slate-400 text-sm mb-6">See if your case qualifies for small claims court in 30 seconds.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Your State</label>
          <select value={state} onChange={e => setState(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none">
            <option value="">Select state...</option>
            {Object.entries(STATE_LAWS).map(([code, s]) => <option key={code} value={code}>{s.state}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Amount Owed ($)</label>
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 3500" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Type of Dispute</label>
          <select value={caseType} onChange={e => setCaseType(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none">
            <option value="">Select type...</option>
            {CASE_TYPES.map(t => <option key={t.id} value={t.id}>{t.icon} {t.label}</option>)}
          </select>
        </div>
      </div>
      {law && amt > 0 && (
        <div className={`rounded-xl p-6 ${eligible ? 'bg-emerald-500/10 border border-emerald-500/30' : 'bg-red-500/10 border border-red-500/30'}`}>
          {eligible ? (
            <>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">✅</span>
                <span className="text-emerald-400 font-bold text-lg">Your case qualifies for Small Claims Court in {law.state}!</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div><span className="text-slate-400 block">Court</span><span className="font-medium">{law.courtName}</span></div>
                <div><span className="text-slate-400 block">Filing Fee</span><span className="font-medium">{law.filingFee}</span></div>
                <div><span className="text-slate-400 block">Claim Limit</span><span className="font-medium">${law.smallClaimsLimit.toLocaleString()}</span></div>
                <div><span className="text-slate-400 block">Lawyers</span><span className="font-medium">{law.lawyerAllowed ? 'Allowed' : 'Not Allowed'}</span></div>
              </div>
              <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-sm">
                <strong className="text-amber-400">💡 Pro tip:</strong> <span className="text-slate-300">{law.demandLetterRequired ? 'A demand letter is REQUIRED in your state before filing. ClaimKit generates one in 2 minutes.' : 'While not required, sending a demand letter first settles 30-50% of disputes without court. ClaimKit generates one in 2 minutes.'}</span>
              </div>
            </>
          ) : overLimit ? (
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚠️</span>
              <span className="text-red-400 font-semibold">${amt.toLocaleString()} exceeds {law.state}&apos;s small claims limit of ${law.smallClaimsLimit.toLocaleString()}. You may need to file in regular civil court or reduce your claim.</span>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

function StatsBar() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-slate-800">
      {[
        { label: 'Civil Cases Filed Annually', value: '42M+' },
        { label: 'Win Rate with Documentation', value: '72%' },
        { label: 'Average Demand Letter Cost (Lawyer)', value: '$200+' },
        { label: 'ClaimKit Price', value: '$9/mo' },
      ].map(s => (
        <div key={s.label} className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-amber-400">{s.value}</div>
          <div className="text-xs text-slate-400 mt-1">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-block bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 text-xs text-amber-400 font-medium mb-6">
            ⚖️ State-specific guidance for 16 states
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Someone Owes You Money.<br />
            <span className="text-amber-400">Get It Back.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-8">
            ClaimKit tells you exactly how to file in small claims court in your state — 
            filing guide, demand letters, deadline tracking. No lawyer needed.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-4">
            <Link href="/auth/login" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 py-3.5 rounded-xl text-lg transition-colors shadow-lg shadow-amber-500/20">
              Start Your Case — Free
            </Link>
            <Link href="/calculator" className="border border-slate-700 hover:border-slate-500 text-white font-semibold px-8 py-3.5 rounded-xl text-lg transition-colors">
              Check Eligibility →
            </Link>
          </div>
          <p className="text-xs text-slate-500">Free plan includes 1 case. No credit card required.</p>
        </section>

        <section className="max-w-6xl mx-auto px-4">
          <StatsBar />
        </section>

        {/* How It Works */}
        <section className="max-w-6xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">How ClaimKit Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', icon: '📝', title: 'Enter Your Case', desc: 'Tell us who owes you, how much, and your state. We handle the rest.' },
              { step: '2', icon: '📨', title: 'Send Demand Letter', desc: 'ClaimKit generates a professional demand letter citing your state\'s laws. Settles 30-50% of cases.' },
              { step: '3', icon: '📋', title: 'Get Filing Guide', desc: 'Exact court, forms, fees, and step-by-step instructions for YOUR state.' },
              { step: '4', icon: '⏰', title: 'Track Deadlines', desc: 'Countdown timers for filing deadlines, service requirements, and court dates.' },
            ].map(s => (
              <div key={s.step} className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 text-center relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-900 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold">{s.step}</div>
                <div className="text-3xl mb-3 mt-2">{s.icon}</div>
                <h3 className="font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Case Calculator */}
        <section className="max-w-4xl mx-auto px-4 pb-20">
          <CaseCalculator />
        </section>

        {/* Case Types */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <h2 className="text-3xl font-bold text-center mb-4">What Can You Sue For?</h2>
          <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">Small claims court covers a wide range of disputes. If someone owes you money, you probably have a case.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CASE_TYPES.map(t => (
              <div key={t.id} className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-amber-500/30 transition-colors">
                <div className="text-2xl mb-2">{t.icon}</div>
                <h3 className="font-semibold text-sm mb-1">{t.label}</h3>
                <p className="text-xs text-slate-400">{t.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Demand Letter Section */}
        <section className="bg-slate-900/30 border-y border-slate-800 py-20">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">The Demand Letter That Settles Cases</h2>
                <p className="text-slate-400 mb-6">
                  Lawyers charge $200+ for a single demand letter. ClaimKit generates a professional, 
                  state-specific demand letter that cites exact statutes and sets a clear deadline.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    'Cites your state\'s specific consumer protection statutes',
                    'Sets a clear payment deadline (typically 10-30 days)',
                    'Professional formatting that signals "I\'m serious"',
                    'Settles 30-50% of disputes without ever going to court',
                    'Print-ready PDF via your browser',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-amber-400 mt-0.5">✓</span>
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 font-mono text-xs text-slate-400 leading-relaxed">
                <div className="text-slate-500 mb-3">[ClaimKit Generated Demand Letter]</div>
                <div className="text-white font-bold mb-2">FORMAL DEMAND FOR PAYMENT</div>
                <div className="mb-2">Dear <span className="text-amber-400">{"{{defendant_name}}"}</span>,</div>
                <div className="mb-2">This letter constitutes a formal demand for payment of <span className="text-emerald-400">$3,500.00</span> owed to me for services rendered on <span className="text-amber-400">{"{{date}}"}</span>.</div>
                <div className="mb-2">Pursuant to <span className="text-amber-400">{"{{state_statute}}"}</span>, you are hereby notified that failure to remit payment within <span className="text-red-400">14 days</span> of this letter will result in the filing of a claim in <span className="text-amber-400">{"{{court_name}}"}</span>.</div>
                <div className="text-slate-500">...</div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="max-w-4xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-center mb-4">A Lawyer Costs $200. We Cost $9.</h2>
          <p className="text-slate-400 text-center mb-10">One recovered debt pays for years of ClaimKit.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Free', price: '$0', period: 'forever', features: ['1 active case', 'Case eligibility check', 'Basic filing guide', 'State law lookup'], cta: 'Start Free', highlight: false },
              { name: 'Pro', price: '$9', period: '/month', features: ['Unlimited cases', 'Demand letter generator', 'Full filing guide + checklists', 'Deadline tracking + reminders', 'Document templates', 'Case timeline'], cta: 'Go Pro', highlight: true },
              { name: 'Case Pack', price: '$29', period: 'one-time', features: ['Everything in Pro', 'Single case, lifetime access', 'Priority support', 'Follow-up letter sequence', 'Settlement calculator'], cta: 'Buy Case Pack', highlight: false },
            ].map(plan => (
              <div key={plan.name} className={`rounded-xl p-6 ${plan.highlight ? 'bg-amber-500/10 border-2 border-amber-500/50 relative' : 'bg-slate-900/50 border border-slate-800'}`}>
                {plan.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
                <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
                <div className="mb-4"><span className="text-3xl font-extrabold">{plan.price}</span><span className="text-slate-400 text-sm">{plan.period}</span></div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map(f => <li key={f} className="text-sm text-slate-300 flex items-start gap-2"><span className="text-amber-400">✓</span>{f}</li>)}
                </ul>
                <Link href="/auth/login" className={`block text-center py-2.5 rounded-lg font-semibold text-sm transition-colors ${plan.highlight ? 'bg-amber-500 hover:bg-amber-400 text-slate-900' : 'border border-slate-700 hover:border-slate-500 text-white'}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-t border-amber-500/20 py-16 text-center">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">Stop Letting People Get Away With It</h2>
            <p className="text-slate-400 mb-8">Every day you wait is a day closer to your statute of limitations expiring. Start your case now.</p>
            <Link href="/auth/login" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 py-3.5 rounded-xl text-lg transition-colors shadow-lg shadow-amber-500/20 inline-block">
              Start Your Case — Free
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
