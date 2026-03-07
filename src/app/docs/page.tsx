import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12 w-full">
        <h1 className="text-3xl font-bold mb-6">How Small Claims Court Works</h1>

        <div className="prose prose-invert prose-sm max-w-none space-y-8">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-amber-400">What is Small Claims Court?</h2>
            <p className="text-slate-300 leading-relaxed">Small claims court is a special court designed to resolve disputes quickly and inexpensively. You don&apos;t need a lawyer (and in some states, lawyers aren&apos;t even allowed). The process is simpler than regular court, hearings are informal, and decisions are typically made the same day.</p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-amber-400">Who Can Use Small Claims Court?</h2>
            <p className="text-slate-300 leading-relaxed mb-3">Anyone who is owed money and wants to recover it can file in small claims court, as long as:</p>
            <ul className="text-slate-300 space-y-1.5 list-disc pl-5">
              <li>The amount is within your state&apos;s limit (typically $2,500-$20,000)</li>
              <li>The dispute is about money (not custody, criminal matters, etc.)</li>
              <li>You file within the statute of limitations</li>
              <li>You file in the correct county (where defendant lives or dispute occurred)</li>
            </ul>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-amber-400">The Small Claims Process</h2>
            <div className="space-y-4">
              {[
                { step: '1', title: 'Send a Demand Letter', desc: 'Before filing, send a formal written demand. This settles 30-50% of disputes and shows good faith to the judge.' },
                { step: '2', title: 'File Your Claim', desc: 'Go to the courthouse (or file online in some states). Pay the filing fee. Fill out the plaintiff claim form.' },
                { step: '3', title: 'Serve the Defendant', desc: 'The defendant must be formally notified. Methods vary by state — certified mail, sheriff, or process server.' },
                { step: '4', title: 'Attend the Hearing', desc: 'Bring all evidence (3 copies). Present your case clearly and concisely. The judge typically decides the same day.' },
                { step: '5', title: 'Collect Your Judgment', desc: 'If you win, the defendant must pay. If they don\'t, you can garnish wages, place liens, or levy bank accounts.' },
              ].map(s => (
                <div key={s.step} className="flex gap-3">
                  <div className="flex-none w-7 h-7 bg-amber-500 text-slate-900 rounded-full flex items-center justify-center text-xs font-bold">{s.step}</div>
                  <div>
                    <h4 className="font-semibold text-sm">{s.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3 text-amber-400">Tips for Winning</h2>
            <ul className="text-slate-300 space-y-2 text-sm">
              <li><strong>Document everything.</strong> Written evidence (contracts, texts, emails, receipts) beats verbal claims every time.</li>
              <li><strong>Send a demand letter first.</strong> Judges like seeing that you tried to resolve it before filing.</li>
              <li><strong>Be organized.</strong> Bring copies of all evidence labeled and in order. Judges see dozens of cases per day — make yours easy.</li>
              <li><strong>Be calm and factual.</strong> Stick to the facts. Don&apos;t get emotional. Let the evidence speak.</li>
              <li><strong>Know your state&apos;s rules.</strong> Filing fees, service methods, and appeal rules vary dramatically by state.</li>
            </ul>
          </div>

          <div className="text-center">
            <Link href="/calculator" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-3 rounded-xl transition-colors inline-block">
              Check Your Case Eligibility →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
