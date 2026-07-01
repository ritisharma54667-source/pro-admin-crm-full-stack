/**
 * FILE: src/store/analyticsStore.js
 * PHASE 7 FIX: Same root issue as the dashboard had — every number here used
 *              to come from utils/mockAnalytics.js (static, never changed).
 *              Now everything is computed from real leads (useLeadsStore)
 *              and real deals (usePipelineStore), windowed by whichever
 *              date range is selected (7d / 30d / 90d / 1y), and recomputed
 *              automatically whenever leads or deals change.
 *
 * NOTES ON A FEW JUDGMENT CALLS (so future-you isn't confused):
 *  - "Sources" revenue/conversion use the `value` field already stored on
 *    each LEAD (not deals) — every lead already carries an estimated deal
 *    value, so this avoids guessing which deal belongs to which lead.
 *  - "Sales Cycle" (avg days lead→close) only counts deals that have a real
 *    createdAt (i.e. ones added through the app, not the original demo
 *    deals which predate this field) — shows "—" until there's enough data.
 *  - Rep "quota" was removed (see SalesRepPerformance.jsx) — there's no
 *    real quota data anywhere in the app, so showing one would just be
 *    another made-up number. Reps are now derived from whichever names
 *    actually appear as an `owner` on a lead or deal.
 */
import { create } from 'zustand';
import { useLeadsStore } from './leadsStore';
import { usePipelineStore } from './pipelineStore';
import { PIPELINE_STAGES } from '@/utils/mockDeals';

const RANGE_DAYS = { '7d': 7, '30d': 30, '90d': 90, '1y': 365 };
const SOURCE_COLORS = {
  'Website': '#F59E0B', 'Referral': '#22C55E', 'Email Campaign': '#3B82F6',
  'Social Media': '#8B5CF6', 'Phone Call': '#EF4444', 'Trade Show': '#06B6D4',
};
const FALLBACK_PALETTE = ['#3B82F6', '#8B5CF6', '#22C55E', '#F59E0B', '#EF4444', '#06B6D4'];

const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const inWindow = (dateStr, from, to) => { if (!dateStr) return false; const d = new Date(dateStr); return d >= from && d <= to; };
const pctChange = (curr, prev) => (prev === 0 ? null : Math.round(((curr - prev) / prev) * 1000) / 10);
const getInitials = (name) => name?.split(' ').slice(0, 2).map(w => w[0]?.toUpperCase()).join('') || '?';
const fmtMoney = (v) => (v >= 1000 ? `$${(v / 1000).toFixed(1)}K` : `$${Math.round(v || 0)}`);

// ============================================================
// COMPUTE FUNCTIONS
// ============================================================

function computeKPIs(leads, deals, days) {
  const now = new Date();
  const curFrom = daysAgo(days), prevFrom = daysAgo(days * 2);
  const curLeads = leads.filter(l => inWindow(l.createdAt, curFrom, now));
  const prevLeads = leads.filter(l => inWindow(l.createdAt, prevFrom, curFrom));
  const curClosed = deals.filter(d => d.stage === 'Close' && inWindow(d.closeDate, curFrom, now));
  const prevClosed = deals.filter(d => d.stage === 'Close' && inWindow(d.closeDate, prevFrom, curFrom));
  const curDeals = deals.filter(d => inWindow(d.closeDate, curFrom, now));
  const prevDeals = deals.filter(d => inWindow(d.closeDate, prevFrom, curFrom));

  const curRevenue = curClosed.reduce((s, d) => s + (d.value || 0), 0);
  const prevRevenue = prevClosed.reduce((s, d) => s + (d.value || 0), 0);
  const avgDealCur = curClosed.length ? curRevenue / curClosed.length : 0;
  const avgDealPrev = prevClosed.length ? prevRevenue / prevClosed.length : 0;
  const winRateCur = curDeals.length ? (curClosed.length / curDeals.length) * 100 : 0;
  const winRatePrev = prevDeals.length ? (prevClosed.length / prevDeals.length) * 100 : 0;
  const revPerLeadCur = curLeads.length ? curRevenue / curLeads.length : 0;
  const revPerLeadPrev = prevLeads.length ? prevRevenue / prevLeads.length : 0;

  // Sales cycle: only deals with a real createdAt (added through the app)
  const cyclesCur = curClosed.filter(d => d.createdAt).map(d => (new Date(d.closeDate) - new Date(d.createdAt)) / 86400000);
  const avgCycle = cyclesCur.length ? Math.round(cyclesCur.reduce((s, v) => s + v, 0) / cyclesCur.length) : null;

  const mk = (label, value, curN, prevN) => ({ label, value, change: pctChange(curN, prevN) ?? 0, positive: (pctChange(curN, prevN) ?? 0) >= 0 });

  return [
    mk('Total Revenue', fmtMoney(curRevenue), curRevenue, prevRevenue),
    mk('Avg Deal Size', avgDealCur ? `$${(avgDealCur / 1000).toFixed(1)}K` : '—', avgDealCur, avgDealPrev),
    mk('Win Rate', `${winRateCur.toFixed(1)}%`, winRateCur, winRatePrev),
    { label: 'Sales Cycle', value: avgCycle !== null ? `${avgCycle} days` : '—', change: 0, positive: true },
    mk('Total Leads', curLeads.length.toLocaleString(), curLeads.length, prevLeads.length),
    mk('Revenue / Lead', revPerLeadCur ? `$${Math.round(revPerLeadCur).toLocaleString()}` : '—', revPerLeadCur, revPerLeadPrev),
  ];
}

function computeRevenueTrend(deals) {
  // Always trailing 12 calendar months, regardless of the date-range filter
  // (the chart's X-axis is months — a 7-day window wouldn't fit it).
  const now = new Date();
  const months = Array.from({ length: 12 }, (_, i) => new Date(now.getFullYear(), now.getMonth() - (11 - i), 1));
  const monthly = months.map(m => ({
    month: m.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    revenue: deals.filter(d => d.stage === 'Close' && d.closeDate && new Date(d.closeDate).getFullYear() === m.getFullYear() && new Date(d.closeDate).getMonth() === m.getMonth()).reduce((s, d) => s + (d.value || 0), 0),
    deals: deals.filter(d => d.closeDate && new Date(d.closeDate).getFullYear() === m.getFullYear() && new Date(d.closeDate).getMonth() === m.getMonth()).length,
  }));
  // "Target" = trailing 3-month rolling average of revenue — a real,
  // explainable baseline rather than an arbitrary made-up number.
  return monthly.map((row, i) => {
    const window = monthly.slice(Math.max(0, i - 3), i);
    const target = window.length ? Math.round(window.reduce((s, r) => s + r.revenue, 0) / window.length) : row.revenue;
    return { ...row, target };
  });
}

function computeFunnel(leads, deals) {
  // Blended funnel: lead-status progression feeding into deal-stage progression.
  // There's no single field that spans both entities, so this stitches the
  // two real progressions together into one visual funnel.
  const stages = [
    { stage: 'Leads', count: leads.length, color: '#3B82F6' },
    { stage: 'Contacted', count: leads.filter(l => l.status !== 'New').length, color: '#8B5CF6' },
    { stage: 'Qualified', count: leads.filter(l => ['Qualified', 'Won'].includes(l.status)).length, color: '#F59E0B' },
    { stage: 'Proposal', count: deals.filter(d => ['Proposal', 'Negotiation', 'Close'].includes(d.stage)).length, color: '#06B6D4' },
    { stage: 'Negotiation', count: deals.filter(d => ['Negotiation', 'Close'].includes(d.stage)).length, color: '#F97316' },
    { stage: 'Won', count: deals.filter(d => d.stage === 'Close').length, color: '#22C55E' },
  ];
  const base = stages[0].count || 1;
  return stages.map(s => ({ ...s, percent: Math.round((s.count / base) * 1000) / 10 }));
}

function computeSources(leads) {
  if (!leads.length) return [];
  const bySource = {};
  leads.forEach(l => {
    const src = l.source || 'Other';
    if (!bySource[src]) bySource[src] = { leads: 0, won: 0, revenue: 0 };
    bySource[src].leads += 1;
    if (l.status === 'Won') { bySource[src].won += 1; bySource[src].revenue += (l.value || 0); }
  });
  return Object.entries(bySource).map(([source, s], i) => ({
    source, leads: s.leads, won: s.won, revenue: s.revenue,
    convRate: s.leads ? Math.round((s.won / s.leads) * 1000) / 10 : 0,
    color: SOURCE_COLORS[source] || FALLBACK_PALETTE[i % FALLBACK_PALETTE.length],
  }));
}

function computeReps(leads, deals) {
  // Reps are whoever actually appears as an `owner` on a lead or deal —
  // no hardcoded team list.
  const names = new Set([...leads.map(l => l.owner), ...deals.map(d => d.owner)].filter(Boolean));
  return [...names].map(name => {
    const repLeads = leads.filter(l => l.owner === name);
    const repDeals = deals.filter(d => d.owner === name);
    const closedDeals = repDeals.filter(d => d.stage === 'Close');
    const revenue = closedDeals.reduce((s, d) => s + (d.value || 0), 0);
    return {
      name, avatar: getInitials(name),
      leads: repLeads.length, deals: closedDeals.length, revenue,
      convRate: repLeads.length ? Math.round((closedDeals.length / repLeads.length) * 1000) / 10 : 0,
    };
  });
}

function computeAll(dateRange) {
  const { leads } = useLeadsStore.getState();
  const { deals } = usePipelineStore.getState();
  const days = RANGE_DAYS[dateRange] || 365;
  return {
    kpis: computeKPIs(leads, deals, days),
    revenue: computeRevenueTrend(deals),
    funnel: computeFunnel(leads, deals),
    sources: computeSources(leads),
    reps: computeReps(leads, deals),
  };
}

export const useAnalyticsStore = create((set, get) => ({
  // ---- STATE ----
  ...computeAll('1y'),
  kpisLoading: true, revenueLoading: true, funnelLoading: true, sourcesLoading: true, repsLoading: true,
  dateRange: '1y',
  revenueTab: 'revenue',

  // ---- LOAD / RECOMPUTE ----
  recompute: () => set({ ...computeAll(get().dateRange) }),

  loadAnalytics: async () => {
    set({ kpisLoading: true, revenueLoading: true, funnelLoading: true, sourcesLoading: true, repsLoading: true });
    await Promise.all([
      useLeadsStore.getState().loadLeads(),
      usePipelineStore.getState().loadDeals(),
    ]);
    set({ ...computeAll(get().dateRange), kpisLoading: false, revenueLoading: false, funnelLoading: false, sourcesLoading: false, repsLoading: false });
  },

  setDateRange: (range) => { set({ dateRange: range }); get().recompute(); },
  setRevenueTab: (tab) => set({ revenueTab: tab }),

  // ---- EXPORT CSV ----
  exportCSV: (data, filename = 'export.csv') => {
    if (!data?.length) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row =>
      Object.values(row)
        .map(v => (typeof v === 'string' && v.includes(',') ? `"${v}"` : v))
        .join(',')
    );
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  },
}));

// ---- LIVE SYNC ----
// Recompute the whole analytics page the instant a lead or deal changes anywhere.
useLeadsStore.subscribe(() => useAnalyticsStore.getState().recompute());
usePipelineStore.subscribe(() => useAnalyticsStore.getState().recompute());
