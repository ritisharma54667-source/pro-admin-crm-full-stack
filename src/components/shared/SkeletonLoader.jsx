import React from 'react';
function Box({ className='' }) { return <div className={`bg-slate-border/50 rounded animate-pulse ${className}`} />; }
export function KPICardSkeleton() {
  return <div className="bg-slate-card border border-slate-border rounded-xl p-5"><div className="flex justify-between mb-4"><Box className="h-4 w-28"/><Box className="h-10 w-10 rounded-lg"/></div><Box className="h-8 w-24 mb-3"/><Box className="h-3 w-36"/></div>;
}
export function ChartSkeleton({ height='h-80' }) {
  return <div className={`bg-slate-card border border-slate-border rounded-xl p-5 ${height}`}><Box className="h-5 w-40 mb-6"/><div className="flex items-end gap-2 h-48">{[40,65,55,80,70,90,75,85,95,82,88,100].map((h,i)=><Box key={i} className="flex-1 rounded" style={{height:`${h}%`}}/>)}</div></div>;
}
export function ActivityItemSkeleton() {
  return <div className="flex gap-3 py-3 border-b border-slate-border/50"><Box className="h-9 w-9 rounded-full flex-shrink-0"/><div className="flex-1"><Box className="h-4 w-40 mb-2"/><Box className="h-3 w-56"/></div></div>;
}
export function TaskItemSkeleton() {
  return <div className="flex gap-3 py-3 border-b border-slate-border/50"><Box className="h-5 w-5 rounded flex-shrink-0"/><div className="flex-1"><Box className="h-4 w-48 mb-2"/><Box className="h-3 w-32"/></div><Box className="h-5 w-14 rounded-full"/></div>;
}
