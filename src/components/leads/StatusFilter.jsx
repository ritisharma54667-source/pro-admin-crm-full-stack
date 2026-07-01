import React from 'react';
import { useLeadsStore } from '@/store/leadsStore';
const STYLES = { All:'bg-slate-text text-slate-elevated', New:'bg-blue-accent text-white', Contacted:'bg-purple-highlight text-white', Qualified:'bg-amber-warning text-slate-elevated', Won:'bg-green-success text-white', Lost:'bg-red-danger text-white' };
const DOTS = { New:'bg-blue-accent', Contacted:'bg-purple-highlight', Qualified:'bg-amber-warning', Won:'bg-green-success', Lost:'bg-red-danger' };
export function StatusFilter() {
  const { filterStatus, setFilterStatus, getStatusCounts } = useLeadsStore();
  const counts = getStatusCounts();
  return (
    <div className="flex items-center gap-1.5 flex-wrap mb-4">
      {['All','New','Contacted','Qualified','Won','Lost'].map(s=>{
        const isActive=filterStatus===s;
        return <button key={s} onClick={()=>setFilterStatus(s)} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${isActive?STYLES[s]:'bg-slate-card border border-slate-border text-slate-muted hover:text-slate-text'}`}>{s!=='All'&&<span className={`w-2 h-2 rounded-full ${isActive?'bg-white/60':DOTS[s]}`}/>}{s}<span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${isActive?'bg-white/20':'bg-slate-elevated text-slate-muted'}`}>{counts[s]??0}</span></button>;
      })}
    </div>
  );
}
