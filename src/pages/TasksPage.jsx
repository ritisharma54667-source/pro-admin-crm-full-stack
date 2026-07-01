import React, { useEffect } from 'react';
import { CheckSquare } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { TasksToolbar } from '@/components/tasks/TasksToolbar';
import { TaskCard } from '@/components/tasks/TaskCard';
import { TaskModal } from '@/components/tasks/TaskModal';
import { TaskDeleteConfirm } from '@/components/tasks/TaskDeleteConfirm';
import { useTasksStore } from '@/store/tasksStore';
function Skel(){return <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-border bg-slate-card animate-pulse"><div className="w-6 h-6 bg-slate-border/50 rounded-full flex-shrink-0 mt-0.5"/><div className="flex-1 space-y-2"><div className="h-4 bg-slate-border/50 rounded w-2/3"/><div className="h-3 bg-slate-border/40 rounded w-1/3"/></div></div>;}
export function TasksPage() {
  const { loadTasks, isLoading, getFilteredTasks } = useTasksStore();
  useEffect(()=>{ loadTasks(); },[]);
  const tasks=getFilteredTasks();
  return (
    <MainLayout pageTitle="Tasks" breadcrumbs={[{label:'Home',href:'/'},{label:'Tasks',active:true}]}>
      <TasksToolbar/>
      <div className="space-y-2">
        {isLoading?[...Array(6)].map((_,i)=><Skel key={i}/>):tasks.length===0?<div className="text-center py-20 bg-slate-card border border-slate-border rounded-xl"><CheckSquare size={40} className="mx-auto mb-3 text-slate-faint"/><p className="text-slate-text font-medium mb-1">No tasks found</p><p className="text-slate-muted text-sm">Adjust filters or add a new task</p></div>:tasks.map(t=><TaskCard key={t.id} task={t}/>)}
      </div>
      <TaskModal/><TaskDeleteConfirm/>
    </MainLayout>
  );
}
