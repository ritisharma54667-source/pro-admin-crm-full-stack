import React from 'react';
export function Card({ children, title, className='', ...p }) {
  return <div className={`bg-slate-card border border-slate-border rounded-xl p-5 ${className}`} {...p}>{title&&<h3 className="text-base font-semibold text-slate-text mb-4">{title}</h3>}{children}</div>;
}
