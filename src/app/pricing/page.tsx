import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 max-w-5xl mx-auto px-4 py-16 w-full">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-3">Simple Pricing</h1>
          <p className="text-slate-400 max-w-lg mx-auto">A lawyer charges $200+ for a single demand letter. ClaimKit gives you the letter, the filing guide, and deadline tracking for $9/mo.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              name: 'Free', price: '$0', period: 'forever',
              features: ['1 active case', 'Case eligibility check', 'State law lookup (16 states)', 'Basic filing guide', 'Case strength calculator'],
              cta: 'Start Free', highlight: false,
            },
            {
              name: 'Pro', price: '$9', period: '/month',
              features: ['Unlimited cases', '📨 Demand letter generator', 'Full filing guide + checklists', '⏰ Deadline tracking + alerts', 'Document templates library', 'Follow-up letter sequence', 'Case timeline & notes', 'Print-ready PDFs'],
              cta: 'Go Pro', highlight: true,
            },
            {
              name: 'Case Pack', price: '$29', period: 'one-time',
              features: ['Everything in Pro', 'Single case — lifetime access', 'Priority support', '3-letter escalation sequence', 'Settlement calculator', 'Evidence checklist generator', 'Court prep guide'],
              cta: 'Buy Case Pack', highlight: false,
            },
          ].map(plan => (
            <div key={plan.name} className={`rounded-xl p-6 ${plan.highlight ? 'bg-amber-500/10 border-2 border-amber-500/50 relative' : 'bg-slate-900/50 border border-slate-800'}`}>
              {plan.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
              <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
              <div className="mb-4"><span className="text-3xl font-extrabold">{plan.price}</span><span className="text-slate-400 text-sm">{plan.period}</span></div>
              <ul className="space-y-2.5 mb-6">
                {plan.features.map(f => <li key={f} className="text-sm text-slate-300 flex items-start gap-2"><span className="text-amber-400 flex-none">✓</span>{f}</li>)}
              </ul>
              <Link href="/auth/login" className={`block text-center py-2.5 rounded-lg font-semibold text-sm transition-colors ${plan.highlight ? 'bg-amber-500 hover:bg-amber-400 text-slate-900' : 'border border-slate-700 hover:border-slate-500 text-white'}`}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8">
          <h2 className="text-xl font-bold text-center mb-6">ClaimKit vs. The Alternatives</h2>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div></div>
            <div className="text-center font-bold text-amber-400">ClaimKit Pro</div>
            <div className="text-center font-bold text-slate-400">Lawyer</div>
            <div className="text-center font-bold text-slate-400">DIY (Google)</div>

            {[
              ['Demand Letter', '✅ Generated', '$200-500', '❌ You write it'],
              ['State-Specific Guidance', '✅ 16 states', '✅ (their state)', '⚠️ Hope you find it'],
              ['Deadline Tracking', '✅ Automated', '✅ Their calendar', '❌ Your memory'],
              ['Filing Instructions', '✅ Step-by-step', '✅ They do it', '⚠️ Scattered info'],
              ['Cost', '$9/mo', '$200-500/hr', '$0 + your time'],
              ['Available 24/7', '✅', '❌', '✅'],
            ].map(row => (
              <div key={row[0]} className="contents">
                <div className="py-2 border-t border-slate-800 text-slate-400">{row[0]}</div>
                <div className="py-2 border-t border-slate-800 text-center text-emerald-400">{row[1]}</div>
                <div className="py-2 border-t border-slate-800 text-center">{row[2]}</div>
                <div className="py-2 border-t border-slate-800 text-center">{row[3]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Money Back */}
        <div className="mt-12 text-center bg-slate-900/50 border border-slate-800 rounded-xl p-8">
          <div className="text-3xl mb-3">💸</div>
          <h3 className="text-lg font-bold mb-2">One Recovered Debt Pays for Years of ClaimKit</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto">If your $3,500 dispute settles after a demand letter, you&apos;ve earned a 389x return on your first month of ClaimKit.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
