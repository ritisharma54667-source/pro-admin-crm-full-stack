import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { ToastContainer } from '@/components/shared/ToastContainer';
import { useUIStore } from '@/store/uiStore';
export function MainLayout({ children, pageTitle='', breadcrumbs=null }) {
  const { sidebarCollapsed } = useUIStore();
  return (
    <div className="min-h-screen bg-slate-base flex flex-col">
      <Sidebar/>
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarCollapsed?'lg:ml-20':'lg:ml-64'}`}>
        <Topbar/>
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {pageTitle && (
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-text mb-1">{pageTitle}</h1>
                {breadcrumbs && (
                  <div className="flex items-center gap-2 text-sm text-slate-muted">
                    {breadcrumbs.map((c,i)=>(
                      <span key={i} className="flex items-center gap-2">
                        {i>0&&<span>/</span>}
                        <span className={c.active?'text-slate-text font-medium':''}>{c.label}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
      <ToastContainer/>
    </div>
  );
}
