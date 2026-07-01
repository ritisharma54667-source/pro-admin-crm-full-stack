/**
 * FILE: src/components/settings/RolesSettings.jsx
 * PURPOSE: Display role definitions and their permissions
 */
import React from 'react';
import { Shield, Check } from 'lucide-react';
import { useSettingsStore } from '@/store/settingsStore';

const ALL_PERMISSIONS = [
  { key: 'all',              label: 'Full Access (all modules)' },
  { key: 'leads',            label: 'Leads — Create, Read, Update, Delete' },
  { key: 'leads:read',       label: 'Leads — Read only' },
  { key: 'pipeline',         label: 'Pipeline — Create, Read, Update, Delete' },
  { key: 'pipeline:read',    label: 'Pipeline — Read only' },
  { key: 'tasks',            label: 'Tasks — Create, Read, Update, Delete' },
  { key: 'analytics',        label: 'Analytics — Full access' },
  { key: 'analytics:read',   label: 'Analytics — Read only' },
];

const ROLE_DESCRIPTIONS = {
  admin:   'Full control over the CRM — manage settings, team, and all data.',
  manager: 'Oversee the sales team, manage leads, pipeline, and view analytics.',
  rep:     'Day-to-day sales activities — manage leads, pipeline, and tasks.',
  viewer:  'Read-only access to review data without making changes.',
};

export function RolesSettings() {
  const { roles, team } = useSettingsStore();

  return (
    <div className="space-y-4">
      {/* Header card */}
      <div className="bg-slate-card border border-slate-border rounded-xl p-6">
        <h2 className="text-lg font-bold text-slate-text mb-1">Roles & Access Control</h2>
        <p className="text-sm text-slate-muted">
          Each team member has a role that controls what they can see and do in ProCRM.
          Assign roles from the Team tab.
        </p>
      </div>

      {/* Role cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map(role => {
          const memberCount = team.filter(m => m.role === role.name).length;
          const hasAll = role.permissions.includes('all');

          return (
            <div key={role.id} className="bg-slate-card border border-slate-border rounded-xl p-5 hover:border-blue-accent/30 transition-colors">
              {/* Role header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${role.bg}`}>
                    <Shield size={20} className={role.color} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-text">{role.name}</p>
                    <p className="text-xs text-slate-muted mt-0.5">
                      {memberCount} member{memberCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${role.bg} ${role.color}`}>
                  {role.id}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-muted mb-4 leading-relaxed">
                {ROLE_DESCRIPTIONS[role.id]}
              </p>

              {/* Permissions list */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-muted uppercase tracking-wider mb-2">
                  Permissions
                </p>
                {hasAll ? (
                  <div className="flex items-center gap-2 text-xs text-green-success">
                    <Check size={13} />
                    <span>All permissions granted</span>
                  </div>
                ) : (
                  ALL_PERMISSIONS.filter(p => !p.key.includes(':') || role.permissions.includes(p.key)).map(p => {
                    const granted = role.permissions.some(rp =>
                      rp === p.key ||
                      (rp === p.key.split(':')[0] && !p.key.includes(':'))
                    );
                    if (!granted) return null;
                    return (
                      <div key={p.key} className="flex items-center gap-2 text-xs text-slate-text">
                        <Check size={12} className="text-green-success flex-shrink-0" />
                        <span>{p.label}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Note */}
      <div className="bg-blue-accent/5 border border-blue-accent/20 rounded-xl p-4">
        <p className="text-sm text-blue-accent font-medium mb-1">Role Management</p>
        <p className="text-xs text-slate-muted">
          To change a team member's role, go to the <strong className="text-slate-text">Team</strong> tab
          and use the role dropdown next to their name. Custom roles can be configured
          after connecting to your backend API.
        </p>
      </div>
    </div>
  );
}
