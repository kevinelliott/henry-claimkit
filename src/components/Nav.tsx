'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav({ isAuth }: { isAuth?: boolean }) {
  const pathname = usePathname();
  const linkClass = (path: string) =>
    `text-sm font-medium transition-colors ${pathname === path ? 'text-amber-400' : 'text-slate-400 hover:text-white'}`;

  return (
    <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">⚖️</span>
          <span className="text-white">Claim<span className="text-amber-400">Kit</span></span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/calculator" className={linkClass('/calculator')}>Case Calculator</Link>
          <Link href="/features" className={linkClass('/features')}>Features</Link>
          <Link href="/pricing" className={linkClass('/pricing')}>Pricing</Link>
          {isAuth ? (
            <Link href="/dashboard" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-4 py-1.5 rounded-lg text-sm transition-colors">
              Dashboard
            </Link>
          ) : (
            <Link href="/auth/login" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-4 py-1.5 rounded-lg text-sm transition-colors">
              Get Started
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
