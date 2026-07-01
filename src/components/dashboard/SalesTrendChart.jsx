import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboardStore } from '@/store/dashboardStore';
import { ChartSkeleton } from '@/components/shared/SkeletonLoader';
const TABS = [
  { key:'revenue', label:'Revenue', dataKey:'revenue', color:'#3B82F6', fmt:(v)=>`$${(v/1000).toFixed(0)}K`, tfmt:(v)=>`$${v.toLocaleString()}` },
  { key:'leads',   label:'Leads',   dataKey:'leads',   color:'#8B5CF6', fmt:(v)=>v.toLocaleString(), tfmt:(v)=>v.toLocaleString() },
  { key:'deals',   label:'Deals',   dataKey:'deals',   color:'#22C55E', fmt:(v)=>v, tfmt:(v)=>v },
];
const FILTERS = [{ key:'1m',label:'1M'},{ key:'3m',label:'3M'},{ key:'6m',label:'6M'},{ key:'12m',label:'12M'}];
function Tip({ active, payload, label, tfmt }) {
  if (!active||!payload?.length) return null;
  return <div className="bg-slate-elevated border border-slate-border rounded-lg px-4 py-3 shadow-xl"><p className="text-slate-muted text-xs mb-1">{label}</p><p className="text-slate-text font-bold">{tfmt(payload[0]?.value)}</p></div>;
}
export function SalesTrendChart() {
  const { salesTrend, salesTrendLoading, activeTrendTab, dateFilter, setActiveTrendTab, setDateFilter } = useDashboardStore();
  const tab = TABS.find(t=>t.key===activeTrendTab)||TABS[0];
  const data = useMemo(()=>salesTrend.slice(-({1:1,3:3,6:6,12:12}[dateFilter]||12)), [salesTrend,dateFilter]);
  if (salesTrendLoading) return <ChartSkeleton/>;
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div><h3 className="text-base font-semibold text-slate-text">Sales Trend</h3><p className="text-xs text-slate-muted mt-0.5">Performance over time</p></div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex bg-slate-elevated rounded-lg p-1 gap-1">
            {TABS.map(t=><button key={t.key} onClick={()=>setActiveTrendTab(t.key)} className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${activeTrendTab===t.key?'bg-slate-card text-slate-text':'text-slate-muted hover:text-slate-text'}`}>{t.label}</button>)}
          </div>
          <div className="flex bg-slate-elevated rounded-lg p-1 gap-1">
            {FILTERS.map(f=><button key={f.key} onClick={()=>setDateFilter(f.key)} className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${dateFilter===f.key?'bg-blue-accent text-white':'text-slate-muted hover:text-slate-text'}`}>{f.label}</button>)}
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{top:5,right:5,bottom:5,left:0}}>
          <defs><linearGradient id="grad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={tab.color} stopOpacity={0.15}/><stop offset="95%" stopColor={tab.color} stopOpacity={0}/></linearGradient></defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#243041" vertical={false}/>
          <XAxis dataKey="month" tick={{fill:'#64748B',fontSize:12}} axisLine={false} tickLine={false} dy={8}/>
          <YAxis tickFormatter={tab.fmt} tick={{fill:'#64748B',fontSize:11}} axisLine={false} tickLine={false} width={55}/>
          <Tooltip content={<Tip tfmt={tab.tfmt}/>} cursor={{stroke:'#243041',strokeWidth:1}}/>
          <Area type="monotone" dataKey={tab.dataKey} stroke={tab.color} strokeWidth={2.5} fill="url(#grad)" dot={false} activeDot={{r:5,fill:tab.color,stroke:'#172033',strokeWidth:2}}/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
