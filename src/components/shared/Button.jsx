import React from 'react';
const V = { primary:'bg-blue-accent text-white hover:bg-blue-dark', secondary:'bg-slate-card text-slate-text border border-slate-border hover:bg-slate-elevated', danger:'bg-red-danger text-white hover:bg-red-700', ghost:'text-blue-accent hover:bg-slate-card' };
const S = { sm:'px-3 py-1.5 text-sm', md:'px-4 py-2 text-sm', lg:'px-6 py-3 text-base' };
export function Button({ variant='primary', size='md', disabled, isLoading, onClick, children, className='', type='button', ...p }) {
  return <button type={type} disabled={disabled||isLoading} onClick={onClick} className={`font-medium rounded-lg transition-all inline-flex items-center justify-center gap-2 focus:outline-none ${V[variant]||V.primary} ${S[size]||S.md} ${disabled||isLoading?'opacity-60 cursor-not-allowed':''} ${className}`} {...p}>{isLoading&&<svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}{children}</button>;
}
