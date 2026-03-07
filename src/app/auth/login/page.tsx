'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase-browser';
import Nav from '@/components/Nav';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setError(error.message);
    else setSent(true);
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">⚖️</div>
            <h1 className="text-2xl font-bold mb-2">Start Your Case</h1>
            <p className="text-slate-400 text-sm">Sign in with your email — no password needed.</p>
          </div>
          {sent ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 text-center">
              <div className="text-3xl mb-3">📧</div>
              <h2 className="font-bold text-lg mb-2">Check Your Email</h2>
              <p className="text-slate-400 text-sm">We sent a magic link to <strong className="text-white">{email}</strong>. Click it to sign in.</p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1.5">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none" />
              </div>
              {error && <div className="text-red-400 text-sm">{error}</div>}
              <button type="submit" disabled={loading} className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-900 font-bold py-2.5 rounded-lg transition-colors">
                {loading ? 'Sending...' : 'Send Magic Link'}
              </button>
              <p className="text-xs text-slate-500 text-center">By signing in, you agree to our Terms of Service.</p>
            </form>
          )}
          <p className="text-center mt-6 text-sm text-slate-500">
            <Link href="/" className="text-amber-400 hover:text-amber-300">← Back to ClaimKit</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
