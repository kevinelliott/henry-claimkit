'use client';

import { Suspense } from 'react';
import Nav from '@/components/Nav';
import { DEMO_CASES } from '@/lib/demo-data';

function DeadlinesContent() {
  const allDeadlines = DEMO_CASES.flatMap(c => {
    const deadlines: { label: string; date: string; caseTitle: string; type: string; caseId: string }[] = [];
    if (c.demandDeadline) deadlines.push({ label: 'Demand Payment Deadline', date: c.demandDeadline, caseTitle: c.title, type: 'demand', caseId: c.id });
    if (c.filingDeadline) deadlines.push({ label: 'Filing Deadline', date: c.filingDeadline, caseTitle: c.title, type: 'filing', caseId: c.id });
    if (c.hearingDate) deadlines.push({ label: 'Court Hearing', date: c.hearingDate, caseTitle: c.title, type: 'hearing', caseId: c.id });
    return deadlines;
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="min-h-screen flex flex-col">
      <Nav isAuth />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold mb-2">⏰ Deadline Tracker</h1>
        <p className="text-slate-400 text-sm mb-8">Never miss a court date or filing deadline. Missing a deadline can cost you your case.</p>

        <div className="space-y-3">
          {allDeadlines.map((d, i) => {
            const days = Math.ceil((new Date(d.date).getTime() - Date.now()) / 86400000);
            const isPast = days < 0;
            const isUrgent = days >= 0 && days <= 3;
            const isWarning = days > 3 && days <= 7;
            const color = isPast ? 'border-red-500/50 bg-red-500/5' : isUrgent ? 'border-red-500/30 bg-red-500/5' : isWarning ? 'border-amber-500/30 bg-amber-500/5' : 'border-slate-800 bg-slate-900/50';
            const icon = d.type === 'demand' ? '📨' : d.type === 'filing' ? '📋' : '🗓️';

            return (
              <div key={i} className={`border rounded-xl p-5 flex items-center justify-between ${color}`}>
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{icon}</div>
                  <div>
                    <div className="font-semibold text-sm">{d.label}</div>
                    <div className="text-xs text-slate-400">{d.caseTitle}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                  <div className={`text-xs font-bold ${isPast ? 'text-red-400' : isUrgent ? 'text-red-400' : isWarning ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {isPast ? `OVERDUE by ${Math.abs(days)}d` : `${days} days remaining`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {allDeadlines.length === 0 && (
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-12 text-center">
            <div className="text-4xl mb-3">⏰</div>
            <h3 className="font-bold text-lg mb-2">No Deadlines Yet</h3>
            <p className="text-slate-400 text-sm">Create a case and send a demand letter to start tracking deadlines.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default function DeadlinesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <DeadlinesContent />
    </Suspense>
  );
}
