import React from 'react';
import { UserPlus, Briefcase, CheckSquare, Phone, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '@/store/uiStore';
const ACTIONS = [
  { id:'lead',    label:'Add Lead',    desc:'Create new lead',   icon:UserPlus,  color:'bg-blue-accent/10 text-blue-accent hover:bg-blue-accent/20',   href:'/leads' },
  { id:'deal',    label:'Create Deal', desc:'Add to pipeline',   icon:Briefcase, color:'bg-purple-highlight/10 text-purple-highlight hover:bg-purple-highlight/20', href:'/pipeline' },
  { id:'task',    label:'Add Task',    desc:'Set a reminder',    icon:CheckSquare,color:'bg-green-success/10 text-green-success hover:bg-green-success/20', href:'/tasks' },
  { id:'call',    label:'Schedule',    desc:'Plan follow-up',    icon:Phone,     color:'bg-amber-warning/10 text-amber-warning hover:bg-amber-warning/20', href:'/tasks' },
];
export function QuickActions() {
  const navigate = useNavigate();
  const { addToast } = useUIStore();
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4"><div className="w-6 h-6 bg-blue-accent/10 rounded flex items-center justify-center"><Plus size={14} className="text-blue-accent"/></div><h3 className="text-base font-semibold text-slate-text">Quick Actions</h3></div>
      <div className="grid grid-cols-2 gap-3">
        {ACTIONS.map(a=>{const Icon=a.icon;return(
          <button key={a.id} onClick={()=>navigate(a.href)} className={`flex flex-col items-center gap-2 p-4 rounded-xl text-center transition-all hover:scale-[1.02] group ${a.color}`}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 bg-current/10"><Icon size={20}/></div>
            <div><p className="text-sm font-semibold leading-tight">{a.label}</p><p className="text-xs opacity-70">{a.desc}</p></div>
          </button>
        );})}
      </div>
    </div>
  );
}
