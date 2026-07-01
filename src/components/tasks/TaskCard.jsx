import React from 'react';
import { Circle, CheckCircle2, Calendar, User, Pencil, Trash2, AlertCircle } from 'lucide-react';
import { useTasksStore } from '@/store/tasksStore';
const PC={Urgent:'bg-red-danger text-white',High:'bg-red-danger/10 text-red-danger border border-red-danger/20',Medium:'bg-amber-warning/10 text-amber-warning border border-amber-warning/20',Low:'bg-slate-border text-slate-muted'};
const SC={Completed:'bg-green-success/10 text-green-success border border-green-success/20',Overdue:'bg-red-danger/10 text-red-danger border border-red-danger/20',Pending:'bg-slate-card text-slate-muted border border-slate-border'};
const fmtD=(d)=>d?new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'—';
export function TaskCard({ task }) {
  const { toggleComplete, openEditModal, confirmDelete } = useTasksStore();
  const done=task.status==='Completed', over=task.status==='Overdue';
  return (
    <div className={`flex items-start gap-4 p-4 rounded-xl border transition-all group ${done?'bg-slate-card/50 border-slate-border/50 opacity-70':over?'bg-red-danger/5 border-red-danger/20':'bg-slate-card border-slate-border hover:border-blue-accent/30'}`}>
      <button onClick={()=>toggleComplete(task.id)} className={`flex-shrink-0 mt-0.5 transition-colors ${done?'text-green-success':'text-slate-muted hover:text-green-success'}`}>{done?<CheckCircle2 size={22}/>:<Circle size={22}/>}</button>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <p className={`text-sm font-medium leading-tight ${done?'line-through text-slate-muted':'text-slate-text'}`}>{task.title}</p>
          <div className="flex items-center gap-2 flex-shrink-0"><span className={`text-xs font-medium px-2 py-0.5 rounded-full ${PC[task.priority]||PC.Low}`}>{task.priority}</span><span className={`text-xs font-medium px-2 py-0.5 rounded-full ${SC[task.status]||SC.Pending}`}>{task.status}</span></div>
        </div>
        {task.notes&&<p className="text-xs text-slate-muted mt-1">{task.notes}</p>}
        <div className="flex items-center gap-4 mt-2 flex-wrap">
          {task.dueDate&&<div className={`flex items-center gap-1.5 text-xs ${over?'text-red-danger':'text-slate-muted'}`}>{over?<AlertCircle size={12}/>:<Calendar size={12}/>}{fmtD(task.dueDate)}</div>}
          {task.owner&&<div className="flex items-center gap-1.5 text-xs text-slate-muted"><User size={12}/>{task.owner}</div>}
          {task.relatedTo&&<span className="text-xs text-slate-faint bg-slate-elevated px-2 py-0.5 rounded-full border border-slate-border">{task.relatedTo}</span>}
        </div>
      </div>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <button onClick={()=>openEditModal(task)} className="p-1.5 text-slate-muted hover:text-amber-warning hover:bg-amber-warning/10 rounded-lg transition-colors"><Pencil size={14}/></button>
        <button onClick={()=>confirmDelete(task.id)} className="p-1.5 text-slate-muted hover:text-red-danger hover:bg-red-danger/10 rounded-lg transition-colors"><Trash2 size={14}/></button>
      </div>
    </div>
  );
}
