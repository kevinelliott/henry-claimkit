import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 max-w-5xl mx-auto px-4 py-16 w-full">
        <div className="text-center mb-14">
          <h1 className="text-3xl font-bold mb-3">Everything You Need to Win Your Case</h1>
          <p className="text-slate-400 max-w-xl mx-auto">From the first demand letter to the courtroom, ClaimKit guides you through every step — with state-specific accuracy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {[
            { icon: '📨', title: 'Demand Letter Generator', desc: 'Professional, state-specific demand letters that cite exact statutes. Settles 30-50% of cases without court. Print-ready PDF.' },
            { icon: '📋', title: 'State Filing Guide', desc: '16 states with exact court names, filing fees, service methods, and step-by-step checklists. No more Googling.' },
            { icon: '⏰', title: 'Deadline Tracker', desc: 'Countdown timers for demand deadlines, filing deadlines, and court dates. Never miss a critical date.' },
            { icon: '🔍', title: 'Case Strength Calculator', desc: 'Evaluate your win probability based on evidence, documentation, and case type. Know before you file.' },
            { icon: '⚖️', title: 'State Law Database', desc: '16 states with claim limits ($2,500-$20,000), statutes of limitations, appeal rules, and lawyer policies.' },
            { icon: '📊', title: 'Financial Analysis', desc: 'Calculate your ROI — filing costs vs. recovery amount. Make sure it\'s worth your time.' },
            { icon: '📄', title: 'Document Templates', desc: 'Demand letters, follow-up notices, and evidence checklists. Pre-filled with your case details.' },
            { icon: '🗓️', title: 'Case Pipeline', desc: 'Track every case from New → Demand Sent → Filed → Served → Hearing → Resolved. Full visibility.' },
          ].map(f => (
            <div key={f.title} className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-amber-500/20 transition-colors">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/auth/login" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 py-3.5 rounded-xl text-lg transition-colors inline-block shadow-lg shadow-amber-500/20">
            Start Your Case — Free
          </Link>
          <p className="text-xs text-slate-500 mt-3">Free plan includes 1 case. No credit card required.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
