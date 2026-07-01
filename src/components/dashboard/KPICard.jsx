import React from 'react';
import { Users, TrendingUp, DollarSign, BarChart3, Bell, ArrowUpRight, ArrowDownRight } from 'lucide-react';
const ICONS = { Users, TrendingUp, DollarSign, BarChart3, Bell };
const THEMES = {
  blue:   { bg:'bg-blue-accent/10',   text:'text-blue-accent' },
  purple: { bg:'bg-purple-highlight/10', text:'text-purple-highlight' },
  green:  { bg:'bg-green-success/10', text:'text-green-success' },
  amber:  { bg:'bg-amber-warning/10', text:'text-amber-warning' },
  red:    { bg:'bg-red-danger/10',    text:'text-red-danger' },
};
export function KPICard({ label, displayValue, icon, color='blue', trend }) {
  const Icon = ICONS[icon] || Users;
  const t = THEMES[color] || THEMES.blue;
  const TI = trend?.positive ? ArrowUpRight : ArrowDownRight;
  const tc = trend?.positive ? 'text-green-success bg-green-success/10' : 'text-red-danger bg-red-danger/10';
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5 hover:shadow-lg transition-all cursor-default group">
      <div className="flex items-start justify-between mb-4">
        <p className="text-slate-muted text-sm font-medium">{label}</p>
        <div className={`p-2.5 rounded-lg ${t.bg} transition-transform group-hover:scale-110`}><Icon size={20} className={t.text}/></div>
      </div>
      <p className="text-3xl font-bold text-slate-text mb-3">{displayValue}</p>
      {trend && (
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${tc}`}><TI size={13}/><span className="text-xs font-semibold">{trend.value}%</span></div>
          <span className="text-xs text-slate-faint">{trend.label}</span>
        </div>
      )}
    </div>
  );
}
