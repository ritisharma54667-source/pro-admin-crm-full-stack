/**
 * FILE: src/components/analytics/LeadSourceBreakdown.jsx
 * PURPOSE: Horizontal bar chart of lead sources with leads, won, revenue, conversion rate
 */
import React, { useState } from 'react';
import { useAnalyticsStore } from '@/store/analyticsStore';

const SORT_OPTIONS = [
  { key: 'leads',     label: 'By Leads' },
  { key: 'revenue',   label: 'By Revenue' },
  { key: 'convRate',  label: 'By Conv. Rate' },
];

function SourceSkeleton() {
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5 animate-pulse">
      <div className="h-5 bg-slate-border/50 rounded w-40 mb-6" />
      {[...Array(6)].map((_, i) => (
        <div key={i} className="flex items-center gap-3 mb-4">
          <div className="h-3 bg-slate-border/50 rounded w-24" />
          <div className="flex-1 h-6 bg-slate-border/50 rounded" />
          <div className="h-3 bg-slate-border/50 rounded w-12" />
        </div>
      ))}
    </div>
  );
}

export function LeadSourceBreakdown() {
  const { sources, sourcesLoading } = useAnalyticsStore();
  const [sortBy, setSortBy] = useState('leads');

  if (sourcesLoading) return <SourceSkeleton />;

  // Sort sources by chosen metric
  const sorted = [...sources].sort((a, b) => b[sortBy] - a[sortBy]);
  const maxVal = Math.max(...sorted.map(s => s[sortBy]));

  const formatValue = (key, val) => {
    if (key === 'revenue')  return `$${(val / 1000).toFixed(0)}K`;
    if (key === 'convRate') return `${val}%`;
    return val.toLocaleString();
  };

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-slate-text">Lead Source Breakdown</h3>
          <p className="text-xs text-slate-muted mt-0.5">Performance by acquisition channel</p>
        </div>
        <div className="flex bg-slate-elevated rounded-lg p-1 gap-1">
          {SORT_OPTIONS.map(o => (
            <button
              key={o.key}
              onClick={() => setSortBy(o.key)}
              className={`px-2.5 py-1.5 rounded text-xs font-medium transition-all ${
                sortBy === o.key
                  ? 'bg-slate-card text-slate-text shadow-sm'
                  : 'text-slate-muted hover:text-slate-text'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Column headers */}
      <div className="flex items-center gap-3 mb-3 px-1">
        <span className="text-xs text-slate-faint w-28">Source</span>
        <span className="flex-1 text-xs text-slate-faint">Performance</span>
        <span className="text-xs text-slate-faint w-10 text-right">Leads</span>
        <span className="text-xs text-slate-faint w-12 text-right">Won</span>
        <span className="text-xs text-slate-faint w-16 text-right">Revenue</span>
        <span className="text-xs text-slate-faint w-14 text-right">Conv %</span>
      </div>

      {/* Source rows */}
      <div className="space-y-3">
        {sorted.map(s => {
          const barWidth = (s[sortBy] / maxVal) * 100;
          return (
            <div key={s.source} className="flex items-center gap-3 group">
              {/* Source name */}
              <div className="flex items-center gap-2 w-28 flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                <span className="text-xs text-slate-text truncate">{s.source}</span>
              </div>

              {/* Progress bar */}
              <div className="flex-1 h-6 bg-slate-elevated rounded overflow-hidden">
                <div
                  className="h-full rounded transition-all duration-500 flex items-center px-2"
                  style={{ width: `${barWidth}%`, backgroundColor: s.color, opacity: 0.7 }}
                />
              </div>

              {/* Stats */}
              <span className="text-xs text-slate-text font-medium w-10 text-right">{s.leads}</span>
              <span className="text-xs text-green-success font-medium w-12 text-right">{s.won}</span>
              <span className="text-xs text-blue-accent font-medium w-16 text-right">${(s.revenue / 1000).toFixed(0)}K</span>
              <span className={`text-xs font-bold w-14 text-right ${s.convRate >= 7 ? 'text-green-success' : s.convRate >= 5 ? 'text-amber-warning' : 'text-slate-muted'}`}>
                {s.convRate}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
