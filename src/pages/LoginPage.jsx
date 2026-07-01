import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { validateEmail } from '@/utils/helpers';
export function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();
  const { addToast } = useUIStore();
  const [form,setForm]=useState({email:'',password:''}),[errors,setErrors]=useState({});
  const hc=(e)=>{const{name,value}=e.target;setForm(p=>({...p,[name]:value}));if(errors[name])setErrors(p=>({...p,[name]:''}));if(error)clearError();};
  const validate=()=>{const e={};if(!form.email.trim())e.email='Email required';else if(!validateEmail(form.email))e.email='Invalid email';if(!form.password)e.password='Password required';setErrors(e);return!Object.keys(e).length;};
  const submit=async(ev)=>{ev.preventDefault();if(!validate())return;const r=await login(form.email,form.password);if(r.success){addToast({type:'success',message:'Welcome back!',duration:3000});navigate('/dashboard');}};
  const inputCls=(f)=>`w-full pl-10 pr-4 py-2.5 bg-slate-elevated border rounded-lg text-slate-text text-sm placeholder-slate-faint focus:outline-none focus:ring-2 focus:ring-blue-accent transition-colors ${errors[f]?'border-red-danger':'border-slate-border'}`;
  return (
    <div className="min-h-screen bg-slate-base flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8"><div className="flex justify-center mb-4"><div className="w-16 h-16 bg-blue-accent rounded-xl flex items-center justify-center shadow-lg shadow-blue-accent/20"><span className="text-white font-bold text-4xl">P</span></div></div><h1 className="text-3xl font-bold text-slate-text mb-2">Welcome back</h1><p className="text-slate-muted">Sign in to your CRM account</p></div>
        <div className="bg-slate-card border border-slate-border rounded-xl p-6 mb-4">
          <form onSubmit={submit} className="space-y-4">
            <div><label className="block text-sm font-medium text-slate-text mb-2">Email <span className="text-red-danger">*</span></label><div className="relative"><Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/><input type="email" name="email" value={form.email} onChange={hc} placeholder="you@example.com" className={inputCls('email')}/></div>{errors.email&&<p className="text-xs text-red-danger mt-1">{errors.email}</p>}</div>
            <div><label className="block text-sm font-medium text-slate-text mb-2">Password <span className="text-red-danger">*</span></label><div className="relative"><Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/><input type="password" name="password" value={form.password} onChange={hc} placeholder="••••••••" className={inputCls('password')}/></div>{errors.password&&<p className="text-xs text-red-danger mt-1">{errors.password}</p>}</div>
            {error&&<div className="bg-red-danger/10 border border-red-danger/20 text-red-danger px-4 py-3 rounded-lg text-sm">{error}</div>}
            <button type="submit" disabled={isLoading} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60">{isLoading?<><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Signing in...</>:'Sign In'}</button>
          </form>
        </div>
        <p className="text-center text-slate-muted text-sm mb-4">Don't have an account? <Link to="/register" className="text-blue-accent font-semibold hover:text-blue-light transition-colors">Create one</Link></p>
      </div>
    </div>
  );
}
