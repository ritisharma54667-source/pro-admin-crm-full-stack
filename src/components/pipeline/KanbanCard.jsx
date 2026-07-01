import React from 'react';
import { Calendar, GripVertical, Pencil, Trash2 } from 'lucide-react';
import { usePipelineStore } from '@/store/pipelineStore';
const fmtV=(v)=>v>=1000000?`$${(v/1000000).toFixed(1)}M`:v>=1000?`$${(v/1000).toFixed(0)}K`:`$${v}`;
const fmtD=(d)=>d?new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric'}):'—';
const pColor=(p)=>p>=75?'text-green-success bg-green-success/10':p>=50?'text-amber-warning bg-amber-warning/10':'text-red-danger bg-red-danger/10';
const pBar=(p)=>p>=75?'#22C55E':p>=50?'#F59E0B':'#EF4444';
export function KanbanCard({ deal }) {
  const { setDragging, clearDrag, openEditModal, confirmDelete } = usePipelineStore();
  return (
    <div draggable onDragStart={e=>{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('dealId',String(deal.id));setDragging(deal.id);}} onDragEnd={clearDrag}
      className="bg-slate-elevated border border-slate-border rounded-xl p-4 cursor-grab active:cursor-grabbing group hover:border-blue-accent/30 hover:shadow-lg hover:shadow-black/20 transition-all select-none">
      <div className="flex items-start gap-2 mb-3">
        <GripVertical size={16} className="text-slate-faint mt-0.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"/>
        <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-slate-text leading-tight truncate">{deal.title}</p><p className="text-xs text-slate-muted mt-0.5 truncate">{deal.company}</p></div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button onClick={e=>{e.stopPropagation();openEditModal(deal);}} className="p-1 text-slate-muted hover:text-amber-warning hover:bg-amber-warning/10 rounded transition-colors"><Pencil size={13}/></button>
          <button onClick={e=>{e.stopPropagation();confirmDelete(deal.id);}} className="p-1 text-slate-muted hover:text-red-danger hover:bg-red-danger/10 rounded transition-colors"><Trash2 size={13}/></button>
        </div>
      </div>
      <p className="text-lg font-bold text-slate-text mb-3">{fmtV(deal.value)}</p>
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1"><span className="text-xs text-slate-muted">Probability</span><span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${pColor(deal.probability)}`}>{deal.probability}%</span></div>
        <div className="h-1.5 bg-slate-border rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-300" style={{width:`${deal.probability}%`,backgroundColor:pBar(deal.probability)}}/></div>
      </div>
      <div className="flex items-center justify-between text-xs text-slate-muted">
        <div className="flex items-center gap-1"><Calendar size={12}/>{fmtD(deal.closeDate)}</div>
        <div className="flex items-center gap-1.5"><div className="w-5 h-5 bg-blue-accent/20 text-blue-accent rounded-full text-xs font-bold flex items-center justify-center">{deal.owner?.split(' ').map(w=>w[0]).join('').slice(0,2)}</div><span>{deal.owner?.split(' ')[0]}</span></div>
      </div>
    </div>
  );
}
