import React, { useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { SalesTrendChart } from '@/components/dashboard/SalesTrendChart';
import { LeadSourceChart } from '@/components/dashboard/LeadSourceChart';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { TaskReminders } from '@/components/dashboard/TaskReminders';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { PipelineSummary } from '@/components/dashboard/PipelineSummary';
import { KPICardSkeleton } from '@/components/shared/SkeletonLoader';
import { useDashboardStore } from '@/store/dashboardStore';
import { useAuthStore } from '@/store/authStore';
export function DashboardPage() {
  const { kpis, kpisLoading, loadDashboard, refreshDashboard } = useDashboardStore();
  const { user } = useAuthStore();
  useEffect(()=>{ loadDashboard(); },[]);
  const greet=()=>{ const h=new Date().getHours(); if(h<12)return'Good morning'; if(h<18)return'Good afternoon'; return'Good evening'; };
  return (
    <MainLayout pageTitle="Dashboard" breadcrumbs={[{label:'Home',href:'/'},{label:'Dashboard',active:true}]}>
      <div className="bg-gradient-to-r from-blue-accent/20 via-slate-card to-purple-highlight/10 border border-blue-accent/20 rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between">
          <div><h2 className="text-xl font-bold text-slate-text">{greet()}, {user?.name?.split(' ')[0]||'there'} 👋</h2><p className="text-slate-muted text-sm mt-1">Here's what's happening with your CRM today.</p></div>
          <button onClick={refreshDashboard} className="flex items-center gap-2 px-3 py-2 bg-slate-card border border-slate-border rounded-lg text-slate-muted hover:text-slate-text transition-colors text-sm"><RefreshCw size={15}/><span className="hidden sm:inline">Refresh</span></button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        {kpisLoading?[...Array(5)].map((_,i)=><KPICardSkeleton key={i}/>):kpis.map(k=><KPICard key={k.id} {...k}/>)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2"><SalesTrendChart/></div>
        <div className="lg:col-span-1"><LeadSourceChart/></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ActivityFeed/>
        <TaskReminders/>
        <div className="flex flex-col gap-6"><QuickActions/><PipelineSummary/></div>
      </div>
    </MainLayout>
  );
}
