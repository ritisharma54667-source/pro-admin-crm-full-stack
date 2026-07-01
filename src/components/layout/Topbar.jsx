import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Moon, Sun, LogOut, Settings, ChevronDown } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
export function Topbar() {
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode } = useUIStore();
  const { user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);
  const initials = (n) => n?.split(' ').slice(0,2).map(w=>w[0]?.toUpperCase()).join('') || 'U';
  const handleLogout = () => { logout(); navigate('/login'); };
  return (
    <header className="sticky top-0 z-30 h-16 bg-slate-elevated border-b border-slate-border">
      <div className="h-full flex items-center justify-end px-6 gap-3">
        <button className="relative p-2 rounded-lg hover:bg-slate-card text-slate-muted transition-colors"><Bell size={20}/><span className="absolute top-1 right-1 w-2 h-2 bg-red-danger rounded-full"/></button>
        <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-slate-card text-slate-muted transition-colors">{isDarkMode?<Sun size={20}/>:<Moon size={20}/>}</button>
        <div className="relative">
          <button onClick={()=>setOpen(!open)} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-card transition-colors">
            <div className="w-8 h-8 bg-blue-accent/20 rounded-lg flex items-center justify-center text-blue-accent text-xs font-bold">{initials(user?.name)}</div>
            <div className="hidden sm:block text-left"><p className="text-sm font-medium text-slate-text">{user?.name||'User'}</p><p className="text-xs text-slate-muted">{user?.role||'Admin'}</p></div>
            <ChevronDown size={16} className={`transition-transform ${open?'rotate-180':''}`}/>
          </button>
          {open && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-slate-card border border-slate-border rounded-lg shadow-xl animate-fade-in z-50">
              <div className="px-4 py-3 border-b border-slate-border"><p className="text-xs text-slate-muted truncate">{user?.email}</p></div>
              <div className="py-1">
                <button onClick={()=>{navigate('/settings');setOpen(false);}} className="w-full text-left px-4 py-2 text-sm text-slate-muted hover:bg-slate-elevated flex items-center gap-2"><Settings size={15}/>Settings</button>
                <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-danger hover:bg-slate-elevated flex items-center gap-2"><LogOut size={15}/>Logout</button>
              </div>
            </div>
          )}
        </div>
        {open && <div className="fixed inset-0 z-40" onClick={()=>setOpen(false)} aria-hidden="true"/>}
      </div>
    </header>
  );
}
