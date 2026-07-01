/**
 * FILE: src/store/dashboardStore.js
 * PHASE 7 FIX — THE BIG ONE:
 *   Every number on the dashboard (Total Leads, Open Deals, Revenue MTD,
 *   Conversion Rate, Follow-ups Due, the Sales Trend chart, Lead Sources
 *   donut, Pipeline summary, Recent Activity, and Task Reminders) used to
 *   come from static arrays in utils/mockData.js. That's why it always
 *   showed "1,284 leads / $284.5K" no matter what you actually had.
 *
 *   Now every one of those values is CALCULATED from the real data sitting
 *   in leadsStore / pipelineStore / tasksStore. A brand-new account with no
 *   leads will show 0s and empty charts. As you add leads, deals, and tasks,
 *   these numbers update automatically — no manual refresh needed, because
 *   this store subscribes to the other three stores at the bottom of the
 *   file and recomputes itself the instant anything changes.
 */
import { create } from 'zustand';
import { useLeadsStore } from './leadsStore';
import { usePipelineStore } from './pipelineStore';
import { useTasksStore } from './tasksStore';
import { PIPELINE_STAGES } from '@/utils/mockDeals'; // only the stage definitions (id/label/color) — not the mock deals

// Known lead-source -> brand colour. Anything custom falls back to the palette below.
const SOURCE_COLORS = {
  'Website': '#F59E0B', 'Referral': '#22C55E', 'Email Campaign': '#3B82F6',
  'Social Media': '#8B5CF6', 'Phone Call': '#EF4444', 'Trade Show': '#06B6D4',
};
const FALLBACK_PALETTE = ['#3B82F6', '#8B5CF6', '#22C55E', '#F59E0B', '#EF4444', '#06B6D4'];

// ---- DATE HELPERS ----
const startOfMonth = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), 1);
const inMonth = (dateStr, monthDate) => {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  return d.getFullYear() === monthDate.getFullYear() && d.getMonth() === monthDate.getMonth();
};
// % change between two numbers, rounded to 1 decimal. Returns null when there's
// nothing to compare against (so the UI can hide the trend badge entirely).
const pctChange = (curr, prev) => (prev === 0 ? null : Math.round(((curr - prev) / prev) * 1000) / 10);
const fmtMoney = (v) => (v >= 1000 ? `$${(v / 1000).toFixed(1)}K` : `$${Math.round(v || 0)}`);

// ============================================================
// COMPUTE FUNCTIONS — each one turns real leads/deals/tasks into
// the exact shape the existing dashboard widgets already expect.
// ============================================================

function computeKPIs(leads, deals, tasks) {
  const now = new Date();
  const thisMonth = startOfMonth(now);
  const lastMonth = startOfMonth(new Date(now.getFullYear(), now.getMonth() - 1, 1));

  const leadsThis = leads.filter(l => inMonth(l.createdAt, thisMonth)).length;
  const leadsLast = leads.filter(l => inMonth(l.createdAt, lastMonth)).length;
  const leadsTrend = pctChange(leadsThis, leadsLast);

  const openDeals = deals.filter(d => d.stage !== 'Close');
  const openThis = openDeals.filter(d => inMonth(d.createdAt, thisMonth)).length;
  const openLast = openDeals.filter(d => inMonth(d.createdAt, lastMonth)).length;
  const openTrend = pctChange(openThis, openLast);

  const closedThisMonth = deals.filter(d => d.stage === 'Close' && inMonth(d.closeDate, thisMonth));
  const closedLastMonth = deals.filter(d => d.stage === 'Close' && inMonth(d.closeDate, lastMonth));
  const revenueThis = closedThisMonth.reduce((s, d) => s + (d.value || 0), 0);
  const revenueLast = closedLastMonth.reduce((s, d) => s + (d.value || 0), 0);
  const revenueTrend = pctChange(revenueThis, revenueLast);

  const won = leads.filter(l => l.status === 'Won').length;
  const conversion = leads.length ? Math.round((won / leads.length) * 1000) / 10 : 0;

  const pendingTasks = tasks.filter(t => t.status !== 'Completed');
  const overdueTasks = tasks.filter(t => t.status === 'Overdue');
  const overduePct = pendingTasks.length ? Math.round((overdueTasks.length / pendingTasks.length) * 100) : 0;

  return [
    {
      id: 'leads', label: 'Total Leads', displayValue: leads.length.toLocaleString(), icon: 'Users', color: 'blue',
      trend: leadsTrend === null ? null : { value: Math.abs(leadsTrend), positive: leadsTrend >= 0, label: 'vs last month' },
    },
    {
      id: 'deals', label: 'Open Deals', displayValue: String(openDeals.length), icon: 'TrendingUp', color: 'purple',
      trend: openTrend === null ? null : { value: Math.abs(openTrend), positive: openTrend >= 0, label: 'vs last month' },
    },
    {
      id: 'revenue', label: 'Revenue (MTD)', displayValue: fmtMoney(revenueThis), icon: 'DollarSign', color: 'green',
      trend: revenueTrend === null ? null : { value: Math.abs(revenueTrend), positive: revenueTrend >= 0, label: 'vs last month' },
    },
    { id: 'conversion', label: 'Conversion Rate', displayValue: `${conversion}%`, icon: 'BarChart3', color: 'amber', trend: null },
    {
      id: 'followups', label: 'Follow-ups Due', displayValue: String(pendingTasks.length), icon: 'Bell', color: 'red',
      trend: overdueTasks.length > 0 ? { value: overduePct, positive: false, label: 'overdue' } : null,
    },
  ];
}

function computeSalesTrend(leads, deals) {
  const now = new Date();
  const months = Array.from({ length: 12 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - (11 - i), 1));
  return months.map(m => ({
    month: m.toLocaleDateString('en-US', { month: 'short' }),
    revenue: deals.filter(d => d.stage === 'Close' && inMonth(d.closeDate, m)).reduce((s, d) => s + (d.value || 0), 0),
    leads: leads.filter(l => inMonth(l.createdAt, m)).length,
    deals: deals.filter(d => inMonth(d.createdAt, m)).length,
  }));
}

function computeLeadSources(leads) {
  if (!leads.length) return [];
  const counts = {};
  leads.forEach(l => { const src = l.source || 'Other'; counts[src] = (counts[src] || 0) + 1; });
  const total = leads.length;
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count], i) => ({
      name, count,
      value: Math.round((count / total) * 1000) / 10, // percent share, 1 decimal
      color: SOURCE_COLORS[name] || FALLBACK_PALETTE[i % FALLBACK_PALETTE.length],
    }));
}

function computePipelineSummary(deals) {
  return PIPELINE_STAGES.map(st => {
    const stageDeals = deals.filter(d => d.stage === st.id);
    return { stage: st.id, count: stageDeals.length, value: stageDeals.reduce((s, d) => s + (d.value || 0), 0) };
  });
}

function computeActivities(leads, deals, tasks) {
  const items = [];
  leads.slice(0, 8).forEach(l => items.push({
    id: `lead-${l.id}`, icon: 'UserPlus', color: 'blue',
    message: 'New lead added', detail: `${l.name} — ${l.company}`,
    time: new Date(l.createdAt), user: l.owner || 'You',
  }));
  deals.filter(d => d.stage === 'Close').slice(0, 8).forEach(d => items.push({
    id: `deal-${d.id}`, icon: 'Trophy', color: 'green',
    message: 'Deal closed — Won!', detail: `${d.title} — $${(d.value || 0).toLocaleString()}`,
    time: new Date(d.closeDate || d.createdAt), user: d.owner || 'You',
  }));
  tasks.filter(t => t.status === 'Completed').slice(0, 8).forEach(t => items.push({
    id: `task-${t.id}`, icon: 'CheckCircle', color: 'green',
    message: 'Task completed', detail: t.title,
    time: new Date(t.dueDate), user: t.owner || 'You',
  }));
  return items.sort((a, b) => b.time - a.time).slice(0, 8);
}

function computeDashTasks(tasks) {
  const now = new Date();
  return tasks
    .filter(t => t.status !== 'Completed')
    .map(t => ({
      id: t.id, title: t.title, dueDate: t.dueDate, priority: t.priority,
      owner: t.owner, relatedTo: t.relatedTo, completed: false,
      overdue: t.status === 'Overdue' || new Date(t.dueDate) < now,
    }))
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 6);
}

// Pulls the current state out of the three real data stores and runs it
// through every compute function above. This is the single source of truth
// for the whole dashboard.
function computeAll() {
  const { leads } = useLeadsStore.getState();
  const { deals } = usePipelineStore.getState();
  const { tasks } = useTasksStore.getState();
  return {
    kpis: computeKPIs(leads, deals, tasks),
    salesTrend: computeSalesTrend(leads, deals),
    leadSources: computeLeadSources(leads),
    pipelineSummary: computePipelineSummary(deals),
    activities: computeActivities(leads, deals, tasks),
    tasks: computeDashTasks(tasks),
  };
}

export const useDashboardStore = create((set, get) => ({
  ...computeAll(),
  kpisLoading: true, salesTrendLoading: true, leadSourcesLoading: true,
  activitiesLoading: true, tasksLoading: true, pipelineLoading: true,
  activeTrendTab: 'revenue', dateFilter: '12m',

  // Re-runs every compute function against the latest real data.
  // Called once on mount, and automatically forever after via the
  // store subscriptions set up at the bottom of this file.
  recompute: () => set({ ...computeAll() }),

  // Fetches the latest leads/deals/tasks from the real backend, then
  // recomputes every dashboard widget from that fresh data. Needed because
  // a user landing straight on the dashboard hasn't necessarily visited
  // the Leads/Pipeline/Tasks pages yet (which is where those stores used
  // to get hydrated).
  loadDashboard: async () => {
    set({ kpisLoading: true, salesTrendLoading: true, leadSourcesLoading: true, activitiesLoading: true, tasksLoading: true, pipelineLoading: true });
    await Promise.all([
      useLeadsStore.getState().loadLeads(),
      usePipelineStore.getState().loadDeals(),
      useTasksStore.getState().loadTasks(),
    ]);
    set({ ...computeAll(), kpisLoading: false, salesTrendLoading: false, leadSourcesLoading: false, activitiesLoading: false, tasksLoading: false, pipelineLoading: false });
  },

  // Completing a task from the dashboard widget updates the REAL tasksStore
  // (not a local copy) — the subscription below then recomputes everything.
  completeTask: (id) => useTasksStore.getState().toggleComplete(id),

  setActiveTrendTab: (tab) => set({ activeTrendTab: tab }),
  setDateFilter: (f) => set({ dateFilter: f }), // SalesTrendChart slices the 12mo data client-side, no refetch needed
  refreshDashboard: () => get().loadDashboard(),
}));

// ---- LIVE SYNC ----
// Any time a lead, deal, or task is added/edited/deleted anywhere in the
// app, recompute the dashboard immediately. This is what makes the numbers
// "real" instead of needing a manual refresh.
useLeadsStore.subscribe(() => useDashboardStore.getState().recompute());
usePipelineStore.subscribe(() => useDashboardStore.getState().recompute());
useTasksStore.subscribe(() => useDashboardStore.getState().recompute());
