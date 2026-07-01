/**
 * FILE: src/components/analytics/RevenueChart.jsx
 * PURPOSE: Revenue vs Target area chart over time with tab switcher
 */
import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { useAnalyticsStore } from '@/store/analyticsStore';
import { ChartSkeleton } from '@/components/shared/SkeletonLoader';

const TABS = [
  { key: 'revenue', label: 'Revenue vs Target' },
  { key: 'deals',   label: 'Deals Closed' },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-elevated border border-slate-border rounded-lg px-4 py-3 shadow-xl">
      <p className="text-slate-muted text-xs mb-2 font-medium">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 mb-1">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
          <p className="text-slate-text text-xs">
            {p.name}: <span className="font-bold">
              {p.name.includes('Revenue') || p.name.includes('Target')
                ? `$${(p.value / 1000).toFixed(0)}K`
                : p.value}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}

export function RevenueChart() {
  const { revenue, revenueLoading, revenueTab, setRevenueTab } = useAnalyticsStore();

  if (revenueLoading) return <ChartSkeleton height="h-96" />;

  const isRevenue = revenueTab === 'revenue';

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-slate-text">Revenue Overview</h3>
          <p className="text-xs text-slate-muted mt-0.5">Monthly performance vs target</p>
        </div>
        <div className="flex bg-slate-elevated rounded-lg p-1 gap-1">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setRevenueTab(t.key)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                revenueTab === t.key
                  ? 'bg-slate-card text-slate-text shadow-sm'
                  : 'text-slate-muted hover:text-slate-text'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={revenue} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#3B82F6" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="tgtGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#8B5CF6" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#243041" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} dy={8} />
          <YAxis
            tickFormatter={v => isRevenue ? `$${(v/1000).toFixed(0)}K` : v}
            tick={{ fill: '#64748B', fontSize: 11 }}
            axisLine={false} tickLine={false} width={55}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#243041', strokeWidth: 1 }} />
          <Legend
            wrapperStyle={{ fontSize: '12px', color: '#94A3B8', paddingTop: '16px' }}
          />
          {isRevenue ? (
            <>
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#3B82F6" strokeWidth={2.5} fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: '#3B82F6', stroke: '#172033', strokeWidth: 2 }} />
              <Area type="monotone" dataKey="target"  name="Target"  stroke="#8B5CF6" strokeWidth={2} strokeDasharray="5 5" fill="url(#tgtGrad)" dot={false} activeDot={{ r: 4, fill: '#8B5CF6', stroke: '#172033', strokeWidth: 2 }} />
            </>
          ) : (
            <Area type="monotone" dataKey="deals" name="Deals Closed" stroke="#22C55E" strokeWidth={2.5} fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: '#22C55E', stroke: '#172033', strokeWidth: 2 }} />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
