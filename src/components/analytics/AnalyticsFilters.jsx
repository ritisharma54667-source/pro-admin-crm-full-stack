/**
 * FILE: src/components/analytics/AnalyticsFilters.jsx
 * PURPOSE: Date range filter buttons + CSV export buttons
 */
import React from 'react';
import { Download } from 'lucide-react';
import { useAnalyticsStore } from '@/store/analyticsStore';

const DATE_RANGES = [
  { key: '7d',  label: 'Last 7 days' },
  { key: '30d', label: 'Last 30 days' },
  { key: '90d', label: 'Last 90 days' },
  { key: '1y',  label: 'Last 12 months' },
];

export function AnalyticsFilters() {
  const { dateRange, setDateRange, revenue, sources, reps, exportCSV } = useAnalyticsStore();

  const exports = [
    { label: 'Revenue',  data: revenue, file: 'revenue.csv' },
    { label: 'Sources',  data: sources, file: 'lead_sources.csv' },
    { label: 'Team',     data: reps,    file: 'team_performance.csv' },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-4 bg-slate-card border border-slate-border rounded-xl">
      {/* Date range tabs */}
      <div className="flex items-center gap-1 bg-slate-elevated rounded-lg p-1">
        {DATE_RANGES.map(r => (
          <button
            key={r.key}
            onClick={() => setDateRange(r.key)}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-all duration-150 ${
              dateRange === r.key
                ? 'bg-blue-accent text-white shadow-sm'
                : 'text-slate-muted hover:text-slate-text'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {/* Export buttons */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-muted">Export:</span>
        {exports.map(e => (
          <button
            key={e.label}
            onClick={() => exportCSV(e.data, e.file)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-elevated border border-slate-border text-slate-muted hover:text-slate-text hover:border-blue-accent/40 text-xs font-medium rounded-lg transition-colors"
          >
            <Download size={13} />
            {e.label}
          </button>
        ))}
      </div>
    </div>
  );
}
