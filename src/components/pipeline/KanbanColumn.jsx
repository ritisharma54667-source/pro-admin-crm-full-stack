import React from 'react';
import { Plus } from 'lucide-react';
import { KanbanCard } from './KanbanCard';
import { usePipelineStore } from '@/store/pipelineStore';
const fmtV=(v)=>v>=1000000?`$${(v/1000000).toFixed(1)}M`:v>=1000?`$${(v/1000).toFixed(0)}K`:`$${v}`;
export function KanbanColumn({ stage }) {
  const { deals, dragOverStage, setDragOver, clearDrag, moveDeal, openAddModal } = usePipelineStore();
  const cols = deals.filter(d=>d.stage===stage.id);
  const total = cols.reduce((s,d)=>s+(d.value||0),0);
  const isOver = dragOverStage===stage.id;
  return (
    <div className="flex flex-col w-72 flex-shrink-0">
      <div className={`flex items-center justify-between px-4 py-3 rounded-t-xl border border-b-0 ${stage.borderColor} ${stage.bgColor}`}>
        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor:stage.color}}/><span className={`text-sm font-semibold ${stage.textColor}`}>{stage.label}</span><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${stage.bgColor} ${stage.textColor} border ${stage.borderColor}`}>{cols.length}</span></div>
        <span className="text-xs font-semibold text-slate-muted">{fmtV(total)}</span>
      </div>
      <div onDragOver={e=>{e.preventDefault();setDragOver(stage.id);}} onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget))clearDrag();}} onDrop={e=>{e.preventDefault();const id=parseInt(e.dataTransfer.getData('dealId'));if(id)moveDeal(id,stage.id);}}
        className={`flex-1 min-h-96 p-3 space-y-3 border border-t-0 rounded-b-xl transition-all duration-150 ${isOver?'bg-blue-accent/5 border-blue-accent/40':'bg-slate-card border-slate-border'}`}>
        {cols.length===0?<div className={`flex flex-col items-center justify-center h-32 border-2 border-dashed rounded-xl text-xs text-center transition-colors ${isOver?'border-blue-accent/40 text-blue-accent':'border-slate-border text-slate-faint'}`}>{isOver?'Drop here':'No deals yet'}</div>:cols.map(d=><KanbanCard key={d.id} deal={d}/>)}
        <button onClick={()=>openAddModal(stage.id)} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-slate-border text-slate-muted text-xs font-medium hover:border-blue-accent/40 hover:text-blue-accent hover:bg-blue-accent/5 transition-all"><Plus size={14}/>Add deal</button>
      </div>
    </div>
  );
}
