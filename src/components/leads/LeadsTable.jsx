import React from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown, Pencil, Trash2, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLeadsStore } from '@/store/leadsStore';
const SB = { New:'bg-blue-accent/10 text-blue-accent border border-blue-accent/20', Contacted:'bg-purple-highlight/10 text-purple-highlight border border-purple-highlight/20', Qualified:'bg-amber-warning/10 text-amber-warning border border-amber-warning/20', Won:'bg-green-success/10 text-green-success border border-green-success/20', Lost:'bg-red-danger/10 text-red-danger border border-red-danger/20' };
const PB = { High:'bg-red-danger/10 text-red-danger border border-red-danger/20', Medium:'bg-amber-warning/10 text-amber-warning border border-amber-warning/20', Low:'bg-slate-border text-slate-muted' };
const COLS = [{key:'name',label:'Lead',sortable:true},{key:'company',label:'Company',sortable:true},{key:'status',label:'Status',sortable:true},{key:'priority',label:'Priority',sortable:true},{key:'owner',label:'Owner',sortable:true},{key:'value',label:'Value',sortable:true},{key:'createdAt',label:'Created',sortable:true},{key:'actions',label:'',sortable:false}];
function SI({ col, sortBy, sortOrder }) {
  if(sortBy!==col) return <ChevronsUpDown size={14} className="text-slate-faint"/>;
  return sortOrder==='asc'?<ChevronUp size={14} className="text-blue-accent"/>:<ChevronDown size={14} className="text-blue-accent"/>;
}
function SKRow() {
  return <tr className="border-b border-slate-border/50">{[...Array(8)].map((_,i)=><td key={i} className="px-4 py-3"><div className="h-4 bg-slate-border/50 rounded animate-pulse" style={{width:`${60+Math.random()*40}%`}}/></td>)}</tr>;
}
export function LeadsTable() {
  const { isLoading, getPaginatedLeads, getFilteredLeads, getTotalPages, currentPage, setPage, sortBy, sortOrder, setSort, selectedIds, toggleSelectLead, selectAll, clearSelection, openDrawer, openEditModal, confirmDelete } = useLeadsStore();
  const leads=getPaginatedLeads(), all=getFilteredLeads(), total=getTotalPages();
  const allSel=leads.length>0&&leads.every(l=>selectedIds.includes(l.id));
  const fmtV=(v)=>v?`$${(v/1000).toFixed(0)}K`:'—';
  const fmtD=(d)=>d?new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'2-digit'}):'—';
  const ini=(n)=>n?.split(' ').slice(0,2).map(w=>w[0]?.toUpperCase()).join('')||'?';
  return (
    <div className="bg-slate-card border border-slate-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-elevated border-b border-slate-border">
            <tr>
              <th className="px-4 py-3 w-10"><input type="checkbox" checked={allSel} onChange={allSel?clearSelection:selectAll} className="w-4 h-4 rounded border-slate-border bg-slate-card cursor-pointer accent-blue-accent"/></th>
              {COLS.map(c=><th key={c.key} onClick={c.sortable?()=>setSort(c.key):undefined} className={`px-4 py-3 text-left text-xs font-medium text-slate-muted uppercase tracking-wider ${c.sortable?'cursor-pointer hover:text-slate-text select-none':''}`}><div className="flex items-center gap-1.5">{c.label}{c.sortable&&<SI col={c.key} sortBy={sortBy} sortOrder={sortOrder}/>}</div></th>)}
            </tr>
          </thead>
          <tbody>
            {isLoading?[...Array(6)].map((_,i)=><SKRow key={i}/>):leads.length===0?(<tr><td colSpan={9} className="text-center py-16 text-slate-muted"><div className="flex flex-col items-center gap-3"><div className="text-4xl">🔍</div><p className="font-medium text-slate-text">No leads found</p><p className="text-sm">Adjust your search or filters</p></div></td></tr>):leads.map(l=>(
              <tr key={l.id} className={`border-b border-slate-border/50 last:border-0 hover:bg-slate-elevated/50 transition-colors cursor-pointer group ${selectedIds.includes(l.id)?'bg-blue-accent/5':''}`}>
                <td className="px-4 py-3" onClick={e=>e.stopPropagation()}><input type="checkbox" checked={selectedIds.includes(l.id)} onChange={()=>toggleSelectLead(l.id)} className="w-4 h-4 rounded border-slate-border bg-slate-card cursor-pointer accent-blue-accent"/></td>
                <td className="px-4 py-3" onClick={()=>openDrawer(l.id)}><p className="text-sm font-medium text-slate-text hover:text-blue-accent transition-colors">{l.name}</p><p className="text-xs text-slate-muted mt-0.5">{l.email}</p></td>
                <td className="px-4 py-3" onClick={()=>openDrawer(l.id)}><p className="text-sm text-slate-text">{l.company}</p><p className="text-xs text-slate-muted">{l.jobTitle}</p></td>
                <td className="px-4 py-3" onClick={()=>openDrawer(l.id)}><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${SB[l.status]}`}>{l.status}</span></td>
                <td className="px-4 py-3" onClick={()=>openDrawer(l.id)}><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${PB[l.priority]}`}>{l.priority}</span></td>
                <td className="px-4 py-3" onClick={()=>openDrawer(l.id)}><div className="flex items-center gap-2"><div className="w-6 h-6 bg-blue-accent/20 text-blue-accent rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0">{ini(l.owner)}</div><span className="text-xs text-slate-text">{l.owner?.split(' ')[0]}</span></div></td>
                <td className="px-4 py-3" onClick={()=>openDrawer(l.id)}><span className="text-sm font-medium text-green-success">{fmtV(l.value)}</span></td>
                <td className="px-4 py-3" onClick={()=>openDrawer(l.id)}><span className="text-xs text-slate-muted">{fmtD(l.createdAt)}</span></td>
                <td className="px-4 py-3" onClick={e=>e.stopPropagation()}><div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={()=>openDrawer(l.id)} className="p-1.5 text-slate-muted hover:text-blue-accent hover:bg-blue-accent/10 rounded-lg transition-colors" title="View"><Eye size={15}/></button><button onClick={()=>openEditModal(l)} className="p-1.5 text-slate-muted hover:text-amber-warning hover:bg-amber-warning/10 rounded-lg transition-colors" title="Edit"><Pencil size={15}/></button><button onClick={()=>confirmDelete([l.id])} className="p-1.5 text-slate-muted hover:text-red-danger hover:bg-red-danger/10 rounded-lg transition-colors" title="Delete"><Trash2 size={15}/></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!isLoading&&all.length>0&&(
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-border">
          <p className="text-xs text-slate-muted">Showing <span className="text-slate-text font-medium">{(currentPage-1)*8+1}–{Math.min(currentPage*8,all.length)}</span> of <span className="text-slate-text font-medium">{all.length}</span></p>
          <div className="flex items-center gap-1">
            <button onClick={()=>setPage(currentPage-1)} disabled={currentPage===1} className="p-1.5 text-slate-muted hover:text-slate-text disabled:opacity-30 transition-colors"><ChevronLeft size={16}/></button>
            {[...Array(total)].map((_,i)=><button key={i} onClick={()=>setPage(i+1)} className={`w-7 h-7 text-xs font-medium rounded-lg transition-colors ${currentPage===i+1?'bg-blue-accent text-white':'text-slate-muted hover:bg-slate-elevated'}`}>{i+1}</button>)}
            <button onClick={()=>setPage(currentPage+1)} disabled={currentPage===total} className="p-1.5 text-slate-muted hover:text-slate-text disabled:opacity-30 transition-colors"><ChevronRight size={16}/></button>
          </div>
        </div>
      )}
    </div>
  );
}
