import React from 'react';
import { Plus, ChevronDown } from 'lucide-react';
import { useTasksStore } from '@/store/tasksStore';
import { TEAM_MEMBERS } from '@/utils/mockLeads';
const TABS=['All','Pending','Completed','Overdue'];
const TS={All:'bg-slate-text text-slate-elevated',Pending:'bg-blue-accent text-white',Completed:'bg-green-success text-white',Overdue:'bg-red-danger text-white'};
const TD={Pending:'bg-blue-accent',Completed:'bg-green-success',Overdue:'bg-red-danger'};
function DD({value,onChange,options}){return <div className="relative"><select value={value} onChange={e=>onChange(e.target.value)} className="appearance-none bg-slate-card border border-slate-border text-slate-text text-sm rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-blue-accent cursor-pointer">{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select><ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/></div>;}
export function TasksToolbar() {
  const { filterStatus,filterPriority,filterOwner,setFilterStatus,setFilterPriority,setFilterOwner,openAddModal,getStatusCounts } = useTasksStore();
  const counts=getStatusCounts();
  return (
    <div className="space-y-3 mb-4">
      <div className="flex items-center gap-1.5 flex-wrap">
        {TABS.map(s=>{const ia=filterStatus===s;return<button key={s} onClick={()=>setFilterStatus(s)} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${ia?TS[s]:'bg-slate-card border border-slate-border text-slate-muted hover:text-slate-text'}`}>{s!=='All'&&<span className={`w-2 h-2 rounded-full ${ia?'bg-white/60':TD[s]}`}/>}{s}<span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${ia?'bg-white/20':'bg-slate-elevated text-slate-muted'}`}>{counts[s]??0}</span></button>;})}
      </div>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <DD value={filterPriority} onChange={setFilterPriority} options={[{label:'All Priorities',value:'All'},{label:'Urgent',value:'Urgent'},{label:'High',value:'High'},{label:'Medium',value:'Medium'},{label:'Low',value:'Low'}]}/>
          <DD value={filterOwner} onChange={setFilterOwner} options={[{label:'All Owners',value:'All'},...TEAM_MEMBERS.map(m=>({label:m.name,value:m.name}))]}/>
        </div>
        <button onClick={openAddModal} className="flex items-center gap-2 px-4 py-2 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors"><Plus size={16}/>Add Task</button>
      </div>
    </div>
  );
}
