import React from 'react';
import { X, Mail, Phone, Building2, Briefcase, Calendar, Tag, Pencil, Trash2 } from 'lucide-react';
import { useLeadsStore } from '@/store/leadsStore';
const SC = { New:'bg-blue-accent/10 text-blue-accent', Contacted:'bg-purple-highlight/10 text-purple-highlight', Qualified:'bg-amber-warning/10 text-amber-warning', Won:'bg-green-success/10 text-green-success', Lost:'bg-red-danger/10 text-red-danger' };
const PC = { High:'bg-red-danger/10 text-red-danger', Medium:'bg-amber-warning/10 text-amber-warning', Low:'bg-slate-border text-slate-muted' };
function Row({ icon:Icon, label, value }) {
  if(!value) return null;
  return <div className="flex items-start gap-3 py-2.5 border-b border-slate-border/40 last:border-0"><div className="w-8 h-8 bg-slate-elevated rounded-lg flex items-center justify-center flex-shrink-0"><Icon size={14} className="text-slate-muted"/></div><div><p className="text-xs text-slate-muted mb-0.5">{label}</p><p className="text-sm text-slate-text font-medium">{value}</p></div></div>;
}
export function LeadDrawer() {
  const { leads, drawerLeadId, closeDrawer, openEditModal, confirmDelete } = useLeadsStore();
  const lead = leads.find(l=>l.id===drawerLeadId);
  const isOpen = !!drawerLeadId;
  const ini = (n) => n?.split(' ').slice(0,2).map(w=>w[0]?.toUpperCase()).join('')||'?';
  const fmtD = (d) => d?new Date(d).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'—';
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/40 z-40 transition-opacity" onClick={closeDrawer} aria-hidden="true"/>}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-slate-elevated border-l border-slate-border z-50 flex flex-col transition-transform duration-300 ease-out ${isOpen?'translate-x-0':'translate-x-full'}`}>
        {lead&&<>
          <div className="flex items-center justify-between p-5 border-b border-slate-border flex-shrink-0">
            <div className="flex items-center gap-3"><div className="w-10 h-10 bg-blue-accent/20 text-blue-accent rounded-xl font-bold flex items-center justify-center text-sm">{ini(lead.name)}</div><div><h2 className="text-base font-bold text-slate-text">{lead.name}</h2><p className="text-xs text-slate-muted">{lead.jobTitle} · {lead.company}</p></div></div>
            <button onClick={closeDrawer} className="p-2 text-slate-muted hover:text-slate-text hover:bg-slate-card rounded-lg transition-colors"><X size={18}/></button>
          </div>
          <div className="flex items-center gap-2 px-5 py-3 border-b border-slate-border flex-shrink-0">
            <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${SC[lead.status]}`}>{lead.status}</span>
            <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${PC[lead.priority]}`}>{lead.priority} Priority</span>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {lead.value&&<div className="bg-green-success/5 border border-green-success/20 rounded-xl p-4 text-center"><p className="text-xs text-slate-muted mb-1">Deal Value</p><p className="text-3xl font-bold text-green-success">${lead.value.toLocaleString()}</p></div>}
            <div><h3 className="text-xs font-semibold text-slate-muted uppercase tracking-wider mb-2">Contact</h3><div className="bg-slate-card rounded-xl p-1"><Row icon={Mail} label="Email" value={lead.email}/><Row icon={Phone} label="Phone" value={lead.phone}/><Row icon={Building2} label="Company" value={lead.company}/><Row icon={Briefcase} label="Job Title" value={lead.jobTitle}/></div></div>
            <div><h3 className="text-xs font-semibold text-slate-muted uppercase tracking-wider mb-2">Assignment</h3><div className="bg-slate-card rounded-xl p-1"><Row icon={Calendar} label="Created" value={fmtD(lead.createdAt)}/><Row icon={Calendar} label="Last Contact" value={fmtD(lead.lastContact)}/></div></div>
            {lead.tags?.length>0&&<div><h3 className="text-xs font-semibold text-slate-muted uppercase tracking-wider mb-2">Tags</h3><div className="flex flex-wrap gap-2">{lead.tags.map(t=><span key={t} className="flex items-center gap-1 text-xs bg-slate-card border border-slate-border text-slate-muted px-2.5 py-1 rounded-full"><Tag size={11}/>{t}</span>)}</div></div>}
            {lead.notes&&<div><h3 className="text-xs font-semibold text-slate-muted uppercase tracking-wider mb-2">Notes</h3><div className="bg-slate-card border border-slate-border rounded-xl p-4"><p className="text-sm text-slate-text leading-relaxed">{lead.notes}</p></div></div>}
          </div>
          <div className="flex gap-3 p-5 border-t border-slate-border flex-shrink-0">
            <button onClick={()=>{openEditModal(lead);closeDrawer();}} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors"><Pencil size={15}/>Edit Lead</button>
            <button onClick={()=>{confirmDelete([lead.id]);closeDrawer();}} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-danger/10 hover:bg-red-danger/20 text-red-danger text-sm font-medium rounded-lg border border-red-danger/20 transition-colors"><Trash2 size={15}/>Delete</button>
          </div>
        </>}
      </div>
    </>
  );
}
