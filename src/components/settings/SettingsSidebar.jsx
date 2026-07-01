/**
 * FILE: src/components/settings/SettingsSidebar.jsx
 * PURPOSE: Left navigation tabs for settings sections
 */
import React from 'react';
import { User, Bell, Building2, Users, Shield, Database } from 'lucide-react';
import { useSettingsStore } from '@/store/settingsStore';

const TABS = [
  { id: 'profile',       label: 'Profile',       icon: User,      desc: 'Personal information' },
  { id: 'notifications', label: 'Notifications', icon: Bell,      desc: 'Alert preferences' },
  { id: 'company',       label: 'Company',       icon: Building2, desc: 'Organization settings' },
  { id: 'team',          label: 'Team',          icon: Users,     desc: 'Manage members' },
  { id: 'roles',         label: 'Roles & Access', icon: Shield,   desc: 'Permissions' },
  { id: 'data',          label: 'Data',          icon: Database, desc: 'Sample data & reset' },
];

export function SettingsSidebar() {
  const { activeTab, setActiveTab } = useSettingsStore();

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-2 lg:w-64 flex-shrink-0">
      {TABS.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left
              transition-all duration-150 group
              ${isActive
                ? 'bg-blue-accent text-white'
                : 'text-slate-muted hover:bg-slate-elevated hover:text-slate-text'
              }
            `}
          >
            <Icon size={18} className="flex-shrink-0" />
            <div className="min-w-0">
              <p className={`text-sm font-medium leading-tight ${isActive ? 'text-white' : ''}`}>
                {tab.label}
              </p>
              <p className={`text-xs mt-0.5 truncate ${isActive ? 'text-white/70' : 'text-slate-faint'}`}>
                {tab.desc}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
