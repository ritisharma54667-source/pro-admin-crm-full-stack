/**
 * FILE: src/components/analytics/SalesRepPerformance.jsx
 * PURPOSE: Sales team performance table with quota progress bars
 */
import React from 'react';
import { Trophy } from 'lucide-react';
import { useAnalyticsStore } from '@/store/analyticsStore';

function RepSkeleton() {
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5 animate-pulse">
      <div className="h-5 bg-slate-border/50 rounded w-48 mb-6" />
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-3 border-b border-slate-border/50">
          <div className="w-9 h-9 bg-slate-border/50 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-slate-border/50 rounded w-32" />
            <div className="h-2 bg-slate-border/50 rounded-full w-full" />
          </div>
          <div className="h-4 bg-slate-border/50 rounded w-16" />
        </div>
      ))}
    </div>
  );
}

export function SalesRepPerformance() {
  const { reps, repsLoading } = useAnalyticsStore();

  if (repsLoading) return <RepSkeleton />;

  // Sort by revenue descending
  const sorted = [...reps].sort((a, b) => b.revenue - a.revenue);

  const rankColors = ['text-amber-warning', 'text-slate-muted', 'text-amber-warning/60'];
  const rankBg    = ['bg-amber-warning/10', 'bg-slate-elevated', 'bg-slate-elevated'];

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-text">Sales Rep Performance</h3>
        <p className="text-xs text-slate-muted mt-0.5">Team rankings by revenue this period</p>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-12 gap-2 px-1 mb-2">
        <span className="col-span-1 text-xs text-slate-faint">#</span>
        <span className="col-span-4 text-xs text-slate-faint">Rep</span>
        <span className="col-span-2 text-xs text-slate-faint text-center">Leads</span>
        <span className="col-span-2 text-xs text-slate-faint text-center">Deals</span>
        <span className="col-span-3 text-xs text-slate-faint text-right">Revenue</span>
      </div>

      <div className="space-y-1">
        {sorted.map((rep, i) => (
            <div key={rep.name} className="grid grid-cols-12 gap-2 items-center py-3 px-1 rounded-xl hover:bg-slate-elevated/50 transition-colors group">

              {/* Rank */}
              <div className={`col-span-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${rankBg[i] || 'bg-slate-elevated'} ${rankColors[i] || 'text-slate-muted'}`}>
                {i === 0 ? <Trophy size={14} /> : i + 1}
              </div>

              {/* Rep info */}
              <div className="col-span-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-blue-accent/20 text-blue-accent rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {rep.avatar}
                  </div>
                  <span className="text-sm font-medium text-slate-text truncate">{rep.name.split(' ')[0]}</span>
                </div>
              </div>

              {/* Leads */}
              <div className="col-span-2 text-center">
                <p className="text-sm font-semibold text-slate-text">{rep.leads}</p>
                <p className="text-xs text-slate-faint">leads</p>
              </div>

              {/* Deals */}
              <div className="col-span-2 text-center">
                <p className="text-sm font-semibold text-slate-text">{rep.deals}</p>
                <p className="text-xs text-slate-faint">{rep.convRate}% cr</p>
              </div>

              {/* Revenue */}
              <div className="col-span-3 text-right">
                <p className="text-sm font-bold text-green-success">${(rep.revenue / 1000).toFixed(0)}K</p>
                <p className="text-xs text-slate-faint">closed revenue</p>
              </div>
            </div>
        ))}
      </div>
    </div>
  );
}
