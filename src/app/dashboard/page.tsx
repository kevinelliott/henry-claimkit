'use client';

import { useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import { DEMO_CASES, STATUS_CONFIG, CaseData } from '@/lib/demo-data';
import { STATE_LAWS } from '@/lib/state-laws';

function DaysUntil({ date }: { date: string }) {
  const days = Math.ceil((new Date(date).getTime() - Date.now()) / 86400000);
  if (days < 0) return <span className="text-red-400 font-bold">OVERDUE by {Math.abs(days)}d</span>;
  if (days <= 3) return <span className="text-red-400 font-bold">🔴 {days}d remaining</span>;
  if (days <= 7) return <span className="text-amber-400 font-bold">⚠️ {days}d remaining</span>;
  return <span className="text-emerald-400">{days}d remaining</span>;
}

function CaseCard({ c }: { c: CaseData }) {
  const status = STATUS_CONFIG[c.status];
  const law = STATE_LAWS[c.state];
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-amber-500/30 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-sm mb-1">{c.title}</h3>
          <p className="text-xs text-slate-400">vs. {c.defendant}</p>
        </div>
        <div className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border ${status.color}`}>
          <span>{status.icon}</span>
          <span>{status.label}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-3 text-xs">
        <div>
          <span className="text-slate-500 block">Amount</span>
          <span className="font-bold text-amber-400 text-sm">${c.amount.toLocaleString()}</span>
        </div>
        <div>
          <span className="text-slate-500 block">State</span>
          <span className="font-medium">{law?.state || c.state}</span>
        </div>
        <div>
          <span className="text-slate-500 block">Limit</span>
          <span className="font-medium">${law?.smallClaimsLimit.toLocaleString()}</span>
        </div>
      </div>
      {c.demandDeadline && c.status === 'demand_sent' && (
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg px-3 py-2 text-xs mb-3">
          <span className="text-slate-400">Payment deadline: </span><DaysUntil date={c.demandDeadline} />
        </div>
      )}
      {c.hearingDate && (
        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg px-3 py-2 text-xs mb-3">
          <span className="text-slate-400">Court hearing: </span><DaysUntil date={c.hearingDate} />
        </div>
      )}
      {c.filingDeadline && c.status === 'filing_ready' && (
        <div className="bg-orange-500/5 border border-orange-500/20 rounded-lg px-3 py-2 text-xs mb-3">
          <span className="text-slate-400">Filing deadline: </span><DaysUntil date={c.filingDeadline} />
        </div>
      )}
      <div className="flex gap-2 mt-3">
        <Link href={`/demand-letter?case=${c.id}`} className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors">📨 Demand Letter</Link>
        <Link href={`/filing-guide?state=${c.state}`} className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors">📋 Filing Guide</Link>
        <Link href={`/deadlines?case=${c.id}`} className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors">⏰ Deadlines</Link>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [cases] = useState<CaseData[]>(DEMO_CASES);
  const activeCases = cases.filter(c => c.status !== 'resolved');
  const totalAtStake = activeCases.reduce((sum, c) => sum + c.amount, 0);
  const urgentDeadlines = cases.filter(c => {
    const deadline = c.demandDeadline || c.filingDeadline || c.hearingDate;
    if (!deadline) return false;
    const days = Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000);
    return days >= 0 && days <= 7;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Nav isAuth />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Your Cases</h1>
            <p className="text-slate-400 text-sm">Track every dispute from demand letter to resolution.</p>
          </div>
          <Link href="/case" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-5 py-2 rounded-lg text-sm transition-colors">
            + New Case
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400 mb-1">Active Cases</div>
            <div className="text-2xl font-bold text-amber-400">{activeCases.length}</div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400 mb-1">Total at Stake</div>
            <div className="text-2xl font-bold text-emerald-400">${totalAtStake.toLocaleString()}</div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400 mb-1">Urgent Deadlines</div>
            <div className="text-2xl font-bold text-red-400">{urgentDeadlines.length}</div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
            <div className="text-xs text-slate-400 mb-1">Resolved</div>
            <div className="text-2xl font-bold text-slate-400">{cases.filter(c => c.status === 'resolved').length}</div>
          </div>
        </div>

        {/* Urgent Alert */}
        {urgentDeadlines.length > 0 && (
          <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 mb-8">
            <h3 className="text-red-400 font-bold text-sm mb-2">🚨 Urgent Deadlines</h3>
            {urgentDeadlines.map(c => (
              <div key={c.id} className="flex items-center justify-between text-sm py-1.5">
                <span className="text-slate-300">{c.title}</span>
                <DaysUntil date={(c.demandDeadline || c.filingDeadline || c.hearingDate)!} />
              </div>
            ))}
          </div>
        )}

        {/* Pipeline */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
            const count = cases.filter(c => c.status === key).length;
            return (
              <div key={key} className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border whitespace-nowrap ${count > 0 ? cfg.color : 'text-slate-600 bg-slate-900/30 border-slate-800'}`}>
                <span>{cfg.icon}</span>
                <span>{cfg.label}</span>
                <span className="font-bold">({count})</span>
              </div>
            );
          })}
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cases.map(c => <CaseCard key={c.id} c={c} />)}
        </div>

        {/* Demo Banner */}
        <div className="mt-8 bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 text-center">
          <p className="text-sm text-slate-400">
            📋 <strong className="text-amber-400">Demo Mode</strong> — You&apos;re viewing sample cases. 
            <Link href="/case" className="text-amber-400 hover:text-amber-300 ml-1">Create your first real case →</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
