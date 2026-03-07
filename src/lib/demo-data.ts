export interface CaseData {
  id: string;
  title: string;
  defendant: string;
  amount: number;
  state: string;
  caseType: string;
  status: 'demand_sent' | 'filing_ready' | 'filed' | 'served' | 'hearing_scheduled' | 'resolved' | 'new';
  createdAt: string;
  demandSentDate?: string;
  demandDeadline?: string;
  filingDeadline?: string;
  hearingDate?: string;
  notes?: string;
}

export const DEMO_CASES: CaseData[] = [
  {
    id: 'demo-1',
    title: 'Kitchen Renovation — Unfinished Work',
    defendant: 'Premier Home Builders LLC',
    amount: 4800,
    state: 'CA',
    caseType: 'unpaid_services',
    status: 'demand_sent',
    createdAt: '2026-02-15',
    demandSentDate: '2026-02-20',
    demandDeadline: '2026-03-06',
    notes: 'Contractor abandoned kitchen renovation after receiving 60% upfront payment ($4,800 of $8,000). Work is approximately 40% complete. Have photos, contract, and text messages as evidence.',
  },
  {
    id: 'demo-2',
    title: 'Security Deposit — 742 Evergreen Terrace',
    defendant: 'Lakeside Property Management',
    amount: 2200,
    state: 'CA',
    caseType: 'security_deposit',
    status: 'new',
    createdAt: '2026-03-01',
    notes: 'Moved out Jan 15, 2026. Landlord has not returned $2,200 deposit. CA law requires return within 21 days. Have move-in photos, move-out video walkthrough, and landlord text acknowledging good condition.',
  },
  {
    id: 'demo-3',
    title: 'Auto Repair — Engine Misfire After Service',
    defendant: 'Quick Fix Auto Shop',
    amount: 1850,
    state: 'CA',
    caseType: 'auto_repair',
    status: 'filing_ready',
    createdAt: '2026-02-01',
    demandSentDate: '2026-02-10',
    demandDeadline: '2026-02-24',
    filingDeadline: '2026-05-01',
    notes: 'Paid $1,850 for engine work. Car still misfires. Shop refuses to fix or refund. Have receipt, mechanic second opinion, and text messages.',
  },
  {
    id: 'demo-4',
    title: 'Freelance Web Design — Unpaid Invoice',
    defendant: 'Sarah Mitchell (Mitchell Consulting)',
    amount: 3200,
    state: 'CA',
    caseType: 'unpaid_services',
    status: 'hearing_scheduled',
    createdAt: '2026-01-10',
    demandSentDate: '2026-01-20',
    hearingDate: '2026-03-25',
    notes: 'Completed website redesign per contract. Client accepted delivery but hasn\'t paid final invoice ($3,200). Have signed contract, email approval of deliverables, and 3 unpaid invoices.',
  },
  {
    id: 'demo-5',
    title: 'Personal Loan — College Roommate',
    defendant: 'Jake Thompson',
    amount: 1500,
    state: 'CA',
    caseType: 'personal_loan',
    status: 'resolved',
    createdAt: '2025-12-01',
    demandSentDate: '2025-12-15',
    notes: 'Lent $1,500 via Venmo. Agreed to repay within 3 months. After demand letter, he paid $1,200. Settled for that amount.',
  },
];

export const STATUS_CONFIG: Record<string, { label: string; color: string; icon: string }> = {
  new: { label: 'New Case', color: 'text-blue-400 bg-blue-500/10 border-blue-500/30', icon: '📝' },
  demand_sent: { label: 'Demand Sent', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30', icon: '📨' },
  filing_ready: { label: 'Ready to File', color: 'text-orange-400 bg-orange-500/10 border-orange-500/30', icon: '📋' },
  filed: { label: 'Filed', color: 'text-purple-400 bg-purple-500/10 border-purple-500/30', icon: '⚖️' },
  served: { label: 'Defendant Served', color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30', icon: '📬' },
  hearing_scheduled: { label: 'Hearing Scheduled', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', icon: '🗓️' },
  resolved: { label: 'Resolved', color: 'text-slate-400 bg-slate-500/10 border-slate-500/30', icon: '✅' },
};
