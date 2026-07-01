import React from 'react';
import { Users, Trophy, XCircle, DollarSign } from 'lucide-react';
import { useLeadsStore } from '@/store/leadsStore';
export function LeadsQuickStats() {
  const { leads } = useLeadsStore();
  const won=leads.filter(l=>l.status==='Won').length;
  const lost=leads.filter(l=>l.status==='Lost').length;
  const val=leads.filter(l=>l.status==='Won').reduce((s,l)=>s+(l.value||0),0);
  const stats=[
    {label:'Total Leads',value:leads.length,icon:Users,    color:'text-blue-accent',   bg:'bg-blue-accent/10'},
    {label:'Won',        value:won,          icon:Trophy,   color:'text-green-success', bg:'bg-green-success/10'},
    {label:'Lost',       value:lost,         icon:XCircle,  color:'text-red-danger',    bg:'bg-red-danger/10'},
    {label:'Won Value',  value:`$${(val/1000).toFixed(0)}K`,icon:DollarSign,color:'text-amber-warning',bg:'bg-amber-warning/10'},
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
      {stats.map(s=>{const Icon=s.icon;return<div key={s.label} className="bg-slate-card border border-slate-border rounded-xl px-4 py-3 flex items-center gap-3"><div className={`w-9 h-9 ${s.bg} rounded-lg flex items-center justify-center flex-shrink-0`}><Icon size={18} className={s.color}/></div><div><p className="text-xs text-slate-muted">{s.label}</p><p className={`text-lg font-bold ${s.color}`}>{s.value}</p></div></div>;})}
    </div>
  );
}
