import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { usePipelineStore } from '@/store/pipelineStore';
import { useUIStore } from '@/store/uiStore';
export function DealDeleteConfirm() {
  const { showDeleteConfirm, deleteTargetId, cancelDelete, deleteDeal } = usePipelineStore();
  const { addToast } = useUIStore();
  const [del,setDel]=useState(false);
  if(!showDeleteConfirm)return null;
  const handle=async()=>{setDel(true);await deleteDeal(deleteTargetId);addToast({type:'success',message:'Deal deleted.',duration:3000});cancelDelete();setDel(false);};
  return <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4" onClick={cancelDelete}><div className="w-full max-w-sm bg-slate-elevated border border-slate-border rounded-2xl p-6 shadow-2xl animate-fade-in" onClick={e=>e.stopPropagation()}><div className="w-12 h-12 bg-red-danger/10 rounded-full flex items-center justify-center mx-auto mb-4"><AlertTriangle size={24} className="text-red-danger"/></div><h3 className="text-base font-bold text-slate-text text-center mb-2">Delete deal?</h3><p className="text-sm text-slate-muted text-center mb-6">This cannot be undone.</p><div className="flex gap-3"><button onClick={cancelDelete} className="flex-1 px-4 py-2.5 bg-slate-card border border-slate-border text-slate-text text-sm font-medium rounded-lg">Cancel</button><button onClick={handle} disabled={del} className="flex-1 px-4 py-2.5 bg-red-danger hover:bg-red-700 text-white text-sm font-medium rounded-lg disabled:opacity-60">{del?'Deleting...':'Delete'}</button></div></div></div>;
}
