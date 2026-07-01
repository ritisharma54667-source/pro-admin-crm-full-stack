/**
 * FILE: src/components/analytics/AnalyticsKPIs.jsx
 * PURPOSE: Top row of 6 KPI summary cards on analytics page
 */
import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useAnalyticsStore } from '@/store/analyticsStore';

function KPISkeleton() {
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-4 animate-pulse">
      <div className="h-3 bg-slate-border/50 rounded w-24 mb-3" />
      <div className="h-7 bg-slate-border/50 rounded w-20 mb-2" />
      <div className="h-3 bg-slate-border/50 rounded w-16" />
    </div>
  );
}

export function AnalyticsKPIs() {
  const { kpis, kpisLoading } = useAnalyticsStore();

  if (kpisLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {[...Array(6)].map((_, i) => <KPISkeleton key={i} />)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {kpis.map((kpi, i) => {
        const isPos = kpi.positive;
        const TrendIcon = isPos ? ArrowUpRight : ArrowDownRight;
        const trendColor = isPos ? 'text-green-success' : 'text-red-danger';
        const trendBg = isPos ? 'bg-green-success/10' : 'bg-red-danger/10';
        return (
          <div key={i} className="bg-slate-card border border-slate-border rounded-xl p-4 hover:border-blue-accent/30 transition-colors">
            <p className="text-xs text-slate-muted mb-2 truncate">{kpi.label}</p>
            <p className="text-xl font-bold text-slate-text mb-2">{kpi.value}</p>
            <div className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full ${trendBg}`}>
              <TrendIcon size={12} className={trendColor} />
              <span className={`text-xs font-semibold ${trendColor}`}>{Math.abs(kpi.change)}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
