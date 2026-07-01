import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { validateEmail } from '@/utils/helpers';
export function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, error } = useAuthStore();
  const { addToast } = useUIStore();
  const [form,setForm]=useState({name:'',email:'',password:'',confirm:''}),[errors,setErrors]=useState({});
  const hc=(e)=>{const{name,value}=e.target;setForm(p=>({...p,[name]:value}));if(errors[name])setErrors(p=>({...p,[name]:''}));};
  const validate=()=>{const e={};if(!form.name.trim())e.name='Name required';if(!form.email.trim())e.email='Email required';else if(!validateEmail(form.email))e.email='Invalid email';if(!form.password||form.password.length<8)e.password='Min 8 characters';if(form.password!==form.confirm)e.confirm='Passwords do not match';setErrors(e);return!Object.keys(e).length;};
  const submit=async(ev)=>{ev.preventDefault();if(!validate())return;const r=await register(form.name,form.email,form.password);if(r.success){addToast({type:'success',message:'Account created!',duration:3000});navigate('/dashboard');}};
  const ic=(f)=>`w-full pl-10 pr-4 py-2.5 bg-slate-elevated border rounded-lg text-slate-text text-sm placeholder-slate-faint focus:outline-none focus:ring-2 focus:ring-blue-accent transition-colors ${errors[f]?'border-red-danger':'border-slate-border'}`;
  return (
    <div className="min-h-screen bg-slate-base flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8"><div className="flex justify-center mb-4"><div className="w-16 h-16 bg-blue-accent rounded-xl flex items-center justify-center shadow-lg shadow-blue-accent/20"><span className="text-white font-bold text-4xl">P</span></div></div><h1 className="text-3xl font-bold text-slate-text mb-2">Create account</h1><p className="text-slate-muted">Join ProCRM today</p></div>
        <div className="bg-slate-card border border-slate-border rounded-xl p-6 mb-4">
          <form onSubmit={submit} className="space-y-4">
            <div><label className="block text-sm font-medium text-slate-text mb-2">Full Name <span className="text-red-danger">*</span></label><div className="relative"><User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/><input name="name" value={form.name} onChange={hc} placeholder="John Doe" className={ic('name')}/></div>{errors.name&&<p className="text-xs text-red-danger mt-1">{errors.name}</p>}</div>
            <div><label className="block text-sm font-medium text-slate-text mb-2">Email <span className="text-red-danger">*</span></label><div className="relative"><Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/><input type="email" name="email" value={form.email} onChange={hc} placeholder="you@example.com" className={ic('email')}/></div>{errors.email&&<p className="text-xs text-red-danger mt-1">{errors.email}</p>}</div>
            <div><label className="block text-sm font-medium text-slate-text mb-2">Password <span className="text-red-danger">*</span></label><div className="relative"><Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/><input type="password" name="password" value={form.password} onChange={hc} placeholder="••••••••" className={ic('password')}/></div>{errors.password&&<p className="text-xs text-red-danger mt-1">{errors.password}</p>}</div>
            <div><label className="block text-sm font-medium text-slate-text mb-2">Confirm Password <span className="text-red-danger">*</span></label><div className="relative"><Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-muted pointer-events-none"/><input type="password" name="confirm" value={form.confirm} onChange={hc} placeholder="••••••••" className={ic('confirm')}/></div>{errors.confirm&&<p className="text-xs text-red-danger mt-1">{errors.confirm}</p>}</div>
            {error&&<div className="bg-red-danger/10 border border-red-danger/20 text-red-danger px-4 py-3 rounded-lg text-sm">{error}</div>}
            <button type="submit" disabled={isLoading} className="w-full px-4 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60">{isLoading?'Creating...':'Create Account'}</button>
          </form>
        </div>
        <p className="text-center text-slate-muted text-sm">Already have an account? <Link to="/login" className="text-blue-accent font-semibold hover:text-blue-light transition-colors">Sign in</Link></p>
      </div>
    </div>
  );
}
