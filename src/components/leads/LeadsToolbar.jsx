import React, { useRef } from 'react';
import { Search, Plus, Trash2, X, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { useLeadsStore } from '@/store/leadsStore';
import { TEAM_MEMBERS } from '@/utils/mockLeads';
import { debounce } from '@/utils/helpers';
function DD({ value, onChange, options }) {
  return <div className="relative"><select value={value} onChange={e=>onChange(e.target.value)} className="appearance-none bg-slate-card border border-slate-border text-slate-text text-sm rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-blue-accent cursor-pointer">{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select><ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/></div>;
}
export function LeadsToolbar() {
  const { searchQuery, setSearch, filterPriority, setFilterPriority, filterOwner, setFilterOwner, selectedIds, clearSelection, openAddModal, confirmDelete, resetFilters } = useLeadsStore();
  const ref = useRef(null);
  const search = debounce((v)=>setSearch(v),300);
  const hasFilters = searchQuery||filterPriority!=='All'||filterOwner!=='All';
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-4 mb-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/><input ref={ref} type="text" placeholder="Search name, email, company..." defaultValue={searchQuery} onChange={e=>search(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-slate-elevated border border-slate-border rounded-lg text-slate-text text-sm placeholder-slate-muted focus:outline-none focus:ring-2 focus:ring-blue-accent"/></div>
        <div className="flex items-center gap-2 flex-wrap">
          <SlidersHorizontal size={16} className="text-slate-muted"/>
          <DD value={filterPriority} onChange={setFilterPriority} options={[{label:'All Priorities',value:'All'},{label:'High',value:'High'},{label:'Medium',value:'Medium'},{label:'Low',value:'Low'}]}/>
          <DD value={filterOwner} onChange={setFilterOwner} options={[{label:'All Owners',value:'All'},...TEAM_MEMBERS.map(m=>({label:m.name,value:m.name}))]}/>
          {hasFilters&&<button onClick={()=>{resetFilters();if(ref.current)ref.current.value='';}} className="flex items-center gap-1 text-xs text-slate-muted hover:text-red-danger px-2 py-2"><X size={14}/>Clear</button>}
        </div>
        {selectedIds.length>0&&<div className="flex items-center gap-2 ml-auto bg-blue-accent/10 border border-blue-accent/20 rounded-lg px-3 py-1.5"><span className="text-blue-accent text-xs font-medium">{selectedIds.length} selected</span><button onClick={()=>confirmDelete(selectedIds)} className="text-xs text-red-danger flex items-center gap-1 ml-2"><Trash2 size={14}/>Delete</button><button onClick={clearSelection} className="text-slate-muted ml-1"><X size={14}/></button></div>}
        <button onClick={openAddModal} className="flex items-center gap-2 px-4 py-2 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors ml-auto"><Plus size={16}/>Add Lead</button>
      </div>
    </div>
  );
}
