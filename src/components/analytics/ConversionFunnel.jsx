/**
 * FILE: src/components/analytics/ConversionFunnel.jsx
 * PURPOSE: Visual funnel showing lead → won conversion stages
 */
import React from 'react';
import { useAnalyticsStore } from '@/store/analyticsStore';

function FunnelSkeleton() {
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5 animate-pulse">
      <div className="h-5 bg-slate-border/50 rounded w-40 mb-6" />
      <div className="space-y-3">
        {[100, 80, 60, 45, 30, 18].map((w, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-10 bg-slate-border/50 rounded flex-1" style={{ maxWidth: `${w}%` }} />
            <div className="h-3 bg-slate-border/50 rounded w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ConversionFunnel() {
  const { funnel, funnelLoading } = useAnalyticsStore();

  if (funnelLoading) return <FunnelSkeleton />;

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-text">Conversion Funnel</h3>
        <p className="text-xs text-slate-muted mt-0.5">Lead to won conversion rate</p>
      </div>

      <div className="space-y-2">
        {funnel.map((stage, i) => {
          const dropOff = i > 0 && funnel[i - 1].count
            ? (((funnel[i - 1].count - stage.count) / funnel[i - 1].count) * 100).toFixed(0)
            : null;

          return (
            <div key={stage.stage}>
              {/* Drop-off indicator between stages */}
              {dropOff && (
                <div className="flex items-center gap-2 py-1 pl-4">
                  <div className="w-0.5 h-3 bg-slate-border rounded-full" />
                  <span className="text-xs text-red-danger">↓ {dropOff}% drop-off</span>
                </div>
              )}

              {/* Funnel bar */}
              <div className="flex items-center gap-3 group">
                {/* Bar container */}
                <div className="flex-1 relative">
                  <div
                    className="h-10 rounded-lg flex items-center px-3 transition-all duration-500 group-hover:opacity-90"
                    style={{
                      width: `${stage.percent}%`,
                      backgroundColor: stage.color,
                      minWidth: '60px',
                    }}
                  >
                    <span className="text-white text-xs font-semibold truncate">{stage.stage}</span>
                  </div>
                </div>

                {/* Count + percent */}
                <div className="flex items-center gap-3 flex-shrink-0 w-28 text-right">
                  <span className="text-slate-text text-sm font-semibold w-16 text-right">
                    {stage.count.toLocaleString()}
                  </span>
                  <span className="text-slate-muted text-xs w-12 text-right">
                    {stage.percent}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-5 pt-4 border-t border-slate-border flex items-center justify-between">
        <span className="text-xs text-slate-muted">Overall conversion</span>
        <span className="text-sm font-bold text-green-success">
          {funnel[0]?.count ? ((funnel[funnel.length - 1]?.count / funnel[0].count) * 100).toFixed(1) : '0.0'}%
        </span>
      </div>
    </div>
  );
}
