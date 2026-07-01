import React from 'react';
import { Plus, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { KanbanColumn } from './KanbanColumn';
import { usePipelineStore } from '@/store/pipelineStore';
import { PIPELINE_STAGES } from '@/utils/mockDeals';
const fmtV=(v)=>v>=1000000?`$${(v/1000000).toFixed(1)}M`:v>=1000?`$${(v/1000).toFixed(0)}K`:`$${v}`;
function ColSkeleton(){return <div className="w-72 flex-shrink-0"><div className="h-12 bg-slate-border/30 rounded-t-xl animate-pulse"/><div className="bg-slate-card border border-t-0 border-slate-border rounded-b-xl p-3 space-y-3 min-h-96">{[...Array(3)].map((_,i)=><div key={i} className="bg-slate-elevated border border-slate-border rounded-xl p-4 animate-pulse"><div className="h-4 bg-slate-border/50 rounded w-3/4 mb-2"/><div className="h-3 bg-slate-border/40 rounded w-1/2 mb-4"/><div className="h-6 bg-slate-border/50 rounded w-1/3 mb-3"/><div className="h-1.5 bg-slate-border/50 rounded-full"/></div>)}</div></div>;}
export function KanbanBoard() {
  const { deals, isLoading, openAddModal } = usePipelineStore();
  const total=deals.length, val=deals.reduce((s,d)=>s+(d.value||0),0), avgP=total?Math.round(deals.reduce((s,d)=>s+d.probability,0)/total):0, close=deals.filter(d=>d.stage==='Close').length;
  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[{label:'Total Deals',v:total,icon:TrendingUp,c:'text-blue-accent',bg:'bg-blue-accent/10'},{label:'Pipeline Value',v:fmtV(val),icon:DollarSign,c:'text-green-success',bg:'bg-green-success/10'},{label:'Avg Probability',v:`${avgP}%`,icon:BarChart3,c:'text-amber-warning',bg:'bg-amber-warning/10'},{label:'Ready to Close',v:close,icon:TrendingUp,c:'text-purple-highlight',bg:'bg-purple-highlight/10'}].map(s=>{const Icon=s.icon;return<div key={s.label} className="bg-slate-card border border-slate-border rounded-xl px-4 py-3 flex items-center gap-3"><div className={`w-9 h-9 ${s.bg} rounded-lg flex items-center justify-center flex-shrink-0`}><Icon size={18} className={s.c}/></div><div><p className="text-xs text-slate-muted">{s.label}</p><p className={`text-lg font-bold ${s.c}`}>{s.v}</p></div></div>;})}
      </div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-muted">Drag cards between columns to move deals</p>
        <button onClick={()=>openAddModal('Lead')} className="flex items-center gap-2 px-4 py-2 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors"><Plus size={16}/>Add Deal</button>
      </div>
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {isLoading?[...Array(4)].map((_,i)=><ColSkeleton key={i}/>):PIPELINE_STAGES.map(s=><KanbanColumn key={s.id} stage={s}/>)}
        </div>
      </div>
    </div>
  );
}
