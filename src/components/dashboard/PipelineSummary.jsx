import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDashboardStore } from '@/store/dashboardStore';
const COLORS = { Lead:'#3B82F6', Proposal:'#8B5CF6', Negotiation:'#F59E0B', Close:'#22C55E' };
const fmt = (v) => v>=1000000?`$${(v/1000000).toFixed(1)}M`:v>=1000?`$${(v/1000).toFixed(0)}K`:v?`$${v}`:'—';
export function PipelineSummary() {
  const { pipelineSummary } = useDashboardStore();
  const nav = useNavigate();
  const total = pipelineSummary.reduce((s,p)=>s+p.count,0);
  const totalVal = pipelineSummary.reduce((s,p)=>s+p.value,0);
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-4"><div><h3 className="text-base font-semibold text-slate-text">Pipeline</h3><p className="text-xs text-slate-muted mt-0.5">{total} deals · {fmt(totalVal)}</p></div><button onClick={()=>nav('/pipeline')} className="flex items-center gap-1 text-blue-accent text-xs font-medium hover:text-blue-light"><span>View</span><ArrowRight size={12}/></button></div>
      <div className="space-y-3">
        {pipelineSummary.map(s=>{const color=COLORS[s.stage]||'#3B82F6';const pct=total>0?(s.count/total)*100:0;return(
          <div key={s.stage}><div className="flex items-center justify-between mb-1"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{backgroundColor:color}}/><span className="text-sm text-slate-text">{s.stage}</span></div><div className="flex items-center gap-3"><span className="text-xs text-slate-muted">{s.count}</span><span className="text-xs font-medium text-slate-text w-12 text-right">{fmt(s.value)}</span></div></div><div className="h-1.5 bg-slate-border rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{width:`${pct}%`,backgroundColor:color,opacity:.8}}/></div></div>
        );})}
      </div>
    </div>
  );
}
