import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboardStore } from '@/store/dashboardStore';
import { ChartSkeleton } from '@/components/shared/SkeletonLoader';
function Tip({ active, payload }) {
  if (!active||!payload?.length) return null;
  const d = payload[0].payload;
  return <div className="bg-slate-elevated border border-slate-border rounded-lg px-3 py-2 shadow-xl"><div className="flex items-center gap-2 mb-1"><div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor:d.color}}/><p className="text-slate-text text-sm font-medium">{d.name}</p></div><p className="text-slate-muted text-xs">{d.count} leads ({d.value}%)</p></div>;
}
export function LeadSourceChart() {
  const { leadSources, leadSourcesLoading } = useDashboardStore();
  const [active, setActive] = useState(null);
  if (leadSourcesLoading) return <ChartSkeleton height="h-full"/>;
  const total = leadSources.reduce((s,d)=>s+d.count,0);
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5 h-full">
      <h3 className="text-base font-semibold text-slate-text mb-1">Lead Sources</h3>
      <p className="text-xs text-slate-muted mb-4">Where leads come from</p>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={leadSources} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value" onMouseEnter={(_,i)=>setActive(i)} onMouseLeave={()=>setActive(null)} stroke="none">
            {leadSources.map((e,i)=><Cell key={e.name} fill={e.color} opacity={active===null||active===i?1:0.4}/>)}
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="#F8FAFC" fontSize={20} fontWeight={700}>{total.toLocaleString()}</text>
            <text x="50%" y="50%" dy={18} textAnchor="middle" dominantBaseline="middle" fill="#94A3B8" fontSize={11}>Total</text>
          </Pie>
          <Tooltip content={<Tip/>}/>
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-1.5 mt-2">
        {leadSources.map((s,i)=>(
          <div key={s.name} className={`flex items-center justify-between py-1 px-2 rounded-lg cursor-default transition-colors ${active===i?'bg-slate-elevated':''}`} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)}>
            <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor:s.color}}/><span className="text-xs text-slate-text">{s.name}</span></div>
            <div className="flex items-center gap-3"><span className="text-xs text-slate-muted">{s.count}</span><span className="text-xs font-semibold w-8 text-right" style={{color:s.color}}>{s.value}%</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}
