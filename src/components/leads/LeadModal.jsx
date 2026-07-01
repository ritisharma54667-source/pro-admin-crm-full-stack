import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useLeadsStore } from '@/store/leadsStore';
import { useUIStore } from '@/store/uiStore';
import { TEAM_MEMBERS } from '@/utils/mockLeads';
import { validateEmail } from '@/utils/helpers';
const EMPTY = { name:'',email:'',phone:'',company:'',jobTitle:'',status:'New',priority:'Medium',source:'Website',owner:'Sarah Johnson',value:'',notes:'' };
const inputCls = 'w-full px-3 py-2 bg-slate-card border border-slate-border text-slate-text text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-accent placeholder-slate-faint';
function Field({ label, required, error, children }) { return <div><label className="block text-xs font-medium text-slate-muted mb-1.5">{label}{required&&<span className="text-red-danger ml-1">*</span>}</label>{children}{error&&<p className="text-xs text-red-danger mt-1">{error}</p>}</div>; }
export function LeadModal() {
  const { modalMode, editingLead, closeModal, addLead, updateLead } = useLeadsStore();
  const { addToast } = useUIStore();
  const isOpen=!!modalMode, isEdit=modalMode==='edit';
  const [form,setForm]=useState(EMPTY), [errors,setErrors]=useState({}), [saving,setSaving]=useState(false);
  useEffect(()=>{ if(isEdit&&editingLead){setForm({...EMPTY,...editingLead,value:editingLead.value||''});}else{setForm(EMPTY);}setErrors({}); },[modalMode,editingLead]);
  const handleChange=(e)=>{const{name,value}=e.target;setForm(p=>({...p,[name]:value}));if(errors[name])setErrors(p=>({...p,[name]:''}));};
  const validate=()=>{const e={};if(!form.name.trim())e.name='Name required';if(!form.email.trim())e.email='Email required';else if(!validateEmail(form.email))e.email='Invalid email';if(!form.company.trim())e.company='Company required';setErrors(e);return!Object.keys(e).length;};
  const handleSubmit=async(ev)=>{ ev.preventDefault();if(!validate())return;setSaving(true);try{if(isEdit){await updateLead(editingLead.id,{...form,value:Number(form.value)||0});addToast({type:'success',message:'Lead updated!',duration:3000});}else{await addLead({...form,value:Number(form.value)||0});addToast({type:'success',message:'Lead added!',duration:3000});}closeModal();}catch{addToast({type:'error',message:'Something went wrong.',duration:4000});}finally{setSaving(false);}};
  if(!isOpen)return null;
  const sel=inputCls+' appearance-none cursor-pointer';
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={closeModal}>
      <div className="w-full max-w-2xl bg-slate-elevated border border-slate-border rounded-2xl shadow-2xl max-h-[90vh] flex flex-col animate-fade-in" onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-slate-border flex-shrink-0"><h2 className="text-lg font-bold text-slate-text">{isEdit?'Edit Lead':'Add New Lead'}</h2><button onClick={closeModal} className="p-2 text-slate-muted hover:text-slate-text hover:bg-slate-card rounded-lg transition-colors"><X size={18}/></button></div>
        <div className="flex-1 overflow-y-auto p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name" required error={errors.name}><input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className={inputCls}/></Field>
          <Field label="Email" required error={errors.email}><input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@company.com" className={inputCls}/></Field>
          <Field label="Phone"><input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 555 000 0000" className={inputCls}/></Field>
          <Field label="Company" required error={errors.company}><input name="company" value={form.company} onChange={handleChange} placeholder="Acme Corp" className={inputCls}/></Field>
          <Field label="Job Title"><input name="jobTitle" value={form.jobTitle} onChange={handleChange} placeholder="CEO, VP Sales..." className={inputCls}/></Field>
          <Field label="Deal Value ($)"><input name="value" type="number" value={form.value} onChange={handleChange} placeholder="50000" className={inputCls}/></Field>
          <Field label="Status"><select name="status" value={form.status} onChange={handleChange} className={sel}>{['New','Contacted','Qualified','Won','Lost'].map(s=><option key={s}>{s}</option>)}</select></Field>
          <Field label="Priority"><select name="priority" value={form.priority} onChange={handleChange} className={sel}>{['High','Medium','Low'].map(s=><option key={s}>{s}</option>)}</select></Field>
          <Field label="Source"><select name="source" value={form.source} onChange={handleChange} className={sel}>{['Website','Email Campaign','Social Media','Referral','Phone Call','Trade Show'].map(s=><option key={s}>{s}</option>)}</select></Field>
          <Field label="Assign To"><select name="owner" value={form.owner} onChange={handleChange} className={sel}>{TEAM_MEMBERS.map(m=><option key={m.id} value={m.name}>{m.name}</option>)}</select></Field>
          <div className="sm:col-span-2"><Field label="Notes"><textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Notes..." className={inputCls+' resize-none'}/></Field></div>
        </div>
        <div className="flex gap-3 p-5 border-t border-slate-border flex-shrink-0">
          <button onClick={closeModal} className="flex-1 px-4 py-2.5 bg-slate-card border border-slate-border text-slate-text text-sm font-medium rounded-lg hover:bg-slate-elevated transition-colors">Cancel</button>
          <button onClick={handleSubmit} disabled={saving} className="flex-1 px-4 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60">{saving?'Saving...':isEdit?'Save Changes':'Add Lead'}</button>
        </div>
      </div>
    </div>
  );
}
