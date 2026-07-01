import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, TrendingUp, CheckSquare, BarChart3, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { SIDEBAR_MENU } from '@/utils/constants';
const ICONS = { LayoutDashboard, Users, TrendingUp, CheckSquare, BarChart3, Settings };
export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { user } = useAuthStore();
  const location = useLocation();
  const initials = (n) => n?.split(' ').slice(0,2).map(w=>w[0]?.toUpperCase()).join('') || 'U';
  return (
    <>
      <aside className={`fixed left-0 top-0 h-screen bg-slate-elevated border-r border-slate-border z-40 flex flex-col transition-all duration-300 ${sidebarCollapsed?'w-20':'w-64'}`}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-border flex-shrink-0">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-accent rounded-lg flex items-center justify-center shadow-md"><span className="text-white font-bold text-lg">P</span></div>
              <div><p className="text-slate-text font-bold text-base leading-tight">ProCRM</p><p className="text-slate-faint text-xs">Admin Panel</p></div>
            </div>
          )}
          <button onClick={toggleSidebar} className="p-1.5 hover:bg-slate-card rounded-lg transition-colors text-slate-muted hover:text-slate-text">
            {sidebarCollapsed ? <ChevronRight size={18}/> : <ChevronLeft size={18}/>}
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {SIDEBAR_MENU.map(item => {
            const Icon = ICONS[item.icon];
            const isActive = location.pathname === item.href;
            return (
              <Link key={item.id} to={item.href} title={sidebarCollapsed?item.label:''} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 ${isActive?'bg-blue-accent text-white shadow-md':'text-slate-muted hover:bg-slate-card hover:text-slate-text'}`}>
                {Icon && <Icon size={20} className="flex-shrink-0"/>}
                {!sidebarCollapsed && <span className="text-sm font-medium flex-1">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-slate-border p-3 flex-shrink-0">
          <div className={`flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-card transition-colors cursor-pointer ${sidebarCollapsed?'justify-center':''}`}>
            <div className="w-8 h-8 bg-blue-accent/20 border border-blue-accent/30 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-accent text-xs font-bold">{initials(user?.name)}</div>
            {!sidebarCollapsed && <div className="flex-1 min-w-0"><p className="text-sm font-medium text-slate-text truncate">{user?.name||'User'}</p><p className="text-xs text-slate-muted truncate">{user?.email||''}</p></div>}
          </div>
        </div>
      </aside>
      {!sidebarCollapsed && <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={toggleSidebar} aria-hidden="true"/>}
    </>
  );
}
