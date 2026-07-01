import React from 'react';
import { UserPlus, Trophy, CheckCircle, Star, FileText, Briefcase, XCircle, Calendar } from 'lucide-react';
import { useDashboardStore } from '@/store/dashboardStore';
import { ActivityItemSkeleton } from '@/components/shared/SkeletonLoader';
const ICONS  = { UserPlus, Trophy, CheckCircle, Star, FileText, Briefcase, XCircle, Calendar };
const COLORS = { blue:'bg-blue-accent/10 text-blue-accent', green:'bg-green-success/10 text-green-success', amber:'bg-amber-warning/10 text-amber-warning', red:'bg-red-danger/10 text-red-danger', purple:'bg-purple-highlight/10 text-purple-highlight' };
function ago(date) {
  const s=Math.floor((new Date()-date)/1000);
  if(s<60)return'just now';const m=Math.floor(s/60);if(m<60)return`${m}m ago`;
  const h=Math.floor(m/60);if(h<24)return`${h}h ago`;return`${Math.floor(h/24)}d ago`;
}
export function ActivityFeed() {
  const { activities, activitiesLoading } = useDashboardStore();
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5 h-full">
      <div className="flex items-center justify-between mb-4"><div><h3 className="text-base font-semibold text-slate-text">Recent Activity</h3><p className="text-xs text-slate-muted mt-0.5">Latest CRM events</p></div><button className="text-blue-accent text-xs font-medium hover:text-blue-light">View all</button></div>
      <div className="overflow-y-auto max-h-80">
        {activitiesLoading ? [...Array(5)].map((_,i)=><ActivityItemSkeleton key={i}/>) : activities.map(a=>{
          const Icon = ICONS[a.icon]||FileText;
          const c = COLORS[a.color]||COLORS.blue;
          return (
            <div key={a.id} className="flex items-start gap-3 py-3 border-b border-slate-border/50 last:border-0">
              <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center ${c}`}><Icon size={15}/></div>
              <div className="flex-1 min-w-0"><p className="text-slate-text text-sm font-medium leading-tight mb-0.5">{a.message}</p><p className="text-slate-muted text-xs truncate mb-1">{a.detail}</p><p className="text-slate-faint text-xs">{ago(a.time)}{a.user!=='You'&&` · ${a.user}`}</p></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
