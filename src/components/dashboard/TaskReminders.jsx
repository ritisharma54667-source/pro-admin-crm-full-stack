import React from 'react';
import { Clock, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { useDashboardStore } from '@/store/dashboardStore';
import { TaskItemSkeleton } from '@/components/shared/SkeletonLoader';
const PC = { High:'bg-red-danger/10 text-red-danger', Medium:'bg-amber-warning/10 text-amber-warning', Low:'bg-slate-border text-slate-muted' };
function fmt(d, overdue) {
  const ms=Math.abs(new Date(d)-new Date());const m=Math.floor(ms/60000);const h=Math.floor(m/60);const day=Math.floor(h/24);
  const pfx=overdue?'overdue':'in';
  if(day>0)return`${day}d ${pfx}`;if(h>0)return`${h}h ${pfx}`;return`${m}m ${pfx}`;
}
export function TaskReminders() {
  const { tasks, tasksLoading, completeTask } = useDashboardStore();
  const pending = tasks.filter(t=>!t.completed);
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-4"><div><h3 className="text-base font-semibold text-slate-text">Task Reminders</h3><p className="text-xs text-slate-muted mt-0.5">{pending.length} pending{tasks.filter(t=>t.overdue&&!t.completed).length>0&&<span className="text-red-danger ml-1">· {tasks.filter(t=>t.overdue&&!t.completed).length} overdue</span>}</p></div><button className="text-blue-accent text-xs font-medium hover:text-blue-light">View all</button></div>
      <div>
        {tasksLoading ? [...Array(4)].map((_,i)=><TaskItemSkeleton key={i}/>) : pending.length===0 ? <div className="text-center py-8"><CheckCircle2 size={28} className="mx-auto mb-2 text-green-success opacity-50"/><p className="text-slate-muted text-sm">All done!</p></div> : pending.map(t=>(
          <div key={t.id} className={`flex items-start gap-3 py-3 border-b border-slate-border/50 last:border-0 ${t.completed?'opacity-50':''}`}>
            <button onClick={()=>completeTask(t.id)} className={`flex-shrink-0 mt-0.5 transition-colors ${t.completed?'text-green-success':'text-slate-muted hover:text-green-success'}`}>{t.completed?<CheckCircle2 size={20}/>:<Circle size={20}/>}</button>
            <div className="flex-1 min-w-0"><p className={`text-sm font-medium leading-tight mb-1 ${t.completed?'line-through text-slate-muted':'text-slate-text'}`}>{t.title}</p><div className="flex items-center gap-2 text-xs"><span className={`flex items-center gap-1 ${t.overdue?'text-red-danger':'text-slate-muted'}`}>{t.overdue?<AlertCircle size={11}/>:<Clock size={11}/>}{fmt(t.dueDate,t.overdue)}</span>{t.relatedTo&&<><span className="text-slate-border">·</span><span className="text-slate-faint">{t.relatedTo}</span></>}</div></div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${PC[t.priority]||PC.Low}`}>{t.priority}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
