import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-3">
              <span className="text-2xl">⚖️</span>
              <span>Claim<span className="text-amber-400">Kit</span></span>
            </div>
            <p className="text-slate-400 text-sm">Small Claims Court Made Simple.<br/>State-specific guidance for everyone.</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Product</h4>
            <div className="flex flex-col gap-2 text-sm text-slate-400">
              <Link href="/features" className="hover:text-white">Features</Link>
              <Link href="/pricing" className="hover:text-white">Pricing</Link>
              <Link href="/calculator" className="hover:text-white">Case Calculator</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Resources</h4>
            <div className="flex flex-col gap-2 text-sm text-slate-400">
              <Link href="/docs" className="hover:text-white">How It Works</Link>
              <Link href="/filing-guide" className="hover:text-white">Filing Guide</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Legal</h4>
            <p className="text-xs text-slate-500">ClaimKit provides legal information, not legal advice. Consult an attorney for specific legal questions. Not a law firm.</p>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} ClaimKit. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
