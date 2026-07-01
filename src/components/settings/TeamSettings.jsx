/**
 * FILE: src/components/settings/TeamSettings.jsx
 * PURPOSE: View, invite, manage, and remove team members
 */
import React, { useState } from 'react';
import { UserPlus, Trash2, ChevronDown, CheckCircle, XCircle, X } from 'lucide-react';
import { useSettingsStore } from '@/store/settingsStore';
import { useUIStore } from '@/store/uiStore';

const ROLE_COLORS = {
  'Admin':         'bg-red-danger/10 text-red-danger',
  'Sales Manager': 'bg-amber-warning/10 text-amber-warning',
  'Sales Rep':     'bg-blue-accent/10 text-blue-accent',
  'Viewer':        'bg-slate-elevated text-slate-muted',
};

// ---- INVITE MODAL ----
function InviteModal({ onClose }) {
  const { inviteMember } = useSettingsStore();
  const { addToast } = useUIStore();
  const [form, setForm] = useState({ name: '', email: '', role: 'Sales Rep' });
  const [saving, setSaving] = useState(false);

  const handleInvite = async () => {
    if (!form.name.trim() || !form.email.trim()) return;
    setSaving(true);
    await inviteMember(form);
    addToast({ type: 'success', message: `${form.name} has been added to the team!`, duration: 3000 });
    setSaving(false);
  };

  const ic = 'w-full px-3 py-2.5 bg-slate-card border border-slate-border text-slate-text text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-accent placeholder-slate-faint';

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-md bg-slate-elevated border border-slate-border rounded-2xl shadow-2xl animate-fade-in" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-slate-border">
          <h3 className="text-base font-bold text-slate-text">Invite Team Member</h3>
          <button onClick={onClose} className="p-2 text-slate-muted hover:text-slate-text hover:bg-slate-card rounded-lg transition-colors"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-text mb-2">Full Name <span className="text-red-danger">*</span></label>
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="John Doe" className={ic} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-text mb-2">Email Address <span className="text-red-danger">*</span></label>
            <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="john@company.com" className={ic} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-text mb-2">Role</label>
            <select value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))} className={ic + ' appearance-none cursor-pointer'}>
              {['Admin', 'Sales Manager', 'Sales Rep', 'Viewer'].map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-slate-border">
          <button onClick={onClose} className="flex-1 px-4 py-2.5 bg-slate-card border border-slate-border text-slate-text text-sm font-medium rounded-lg hover:bg-slate-base transition-colors">Cancel</button>
          <button onClick={handleInvite} disabled={saving || !form.name || !form.email} className="flex-1 px-4 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60">
            {saving ? 'Adding...' : 'Add Member'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---- MAIN COMPONENT ----
export function TeamSettings() {
  const { team, showInviteModal, setShowInviteModal, updateMemberRole, removeMember, toggleMemberStatus } = useSettingsStore();
  const { addToast } = useUIStore();

  const handleRemove = (member) => {
    removeMember(member.id);
    addToast({ type: 'success', message: `${member.name} removed from team.`, duration: 3000 });
  };

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-text">Team Management</h2>
          <p className="text-sm text-slate-muted mt-0.5">{team.length} members · Manage roles and access</p>
        </div>
        <button onClick={() => setShowInviteModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors">
          <UserPlus size={16} /> Invite Member
        </button>
      </div>

      {/* Team table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-elevated rounded-lg">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-muted uppercase tracking-wider">Member</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-muted uppercase tracking-wider">Role</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-muted uppercase tracking-wider">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-muted uppercase tracking-wider">Joined</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-border/50">
            {team.map(member => (
              <tr key={member.id} className="hover:bg-slate-elevated/30 transition-colors group">
                {/* Member info */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-accent/20 text-blue-accent rounded-full text-sm font-bold flex items-center justify-center flex-shrink-0">
                      {member.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-text">{member.name}</p>
                      <p className="text-xs text-slate-muted">{member.email}</p>
                    </div>
                  </div>
                </td>

                {/* Role dropdown */}
                <td className="px-4 py-4">
                  <div className="relative inline-block">
                    <select
                      value={member.role}
                      onChange={e => updateMemberRole(member.id, e.target.value)}
                      className={`text-xs font-medium px-2.5 py-1.5 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-accent appearance-none pr-6 ${ROLE_COLORS[member.role] || 'bg-slate-elevated text-slate-muted'}`}
                    >
                      {['Admin', 'Sales Manager', 'Sales Rep', 'Viewer'].map(r => <option key={r}>{r}</option>)}
                    </select>
                    <ChevronDown size={12} className="absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
                  </div>
                </td>

                {/* Status toggle */}
                <td className="px-4 py-4">
                  <button
                    onClick={() => toggleMemberStatus(member.id)}
                    className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full transition-colors ${
                      member.status === 'Active'
                        ? 'bg-green-success/10 text-green-success hover:bg-green-success/20'
                        : 'bg-slate-elevated text-slate-muted hover:bg-slate-border'
                    }`}
                  >
                    {member.status === 'Active' ? <CheckCircle size={12} /> : <XCircle size={12} />}
                    {member.status}
                  </button>
                </td>

                {/* Joined date */}
                <td className="px-4 py-4">
                  <span className="text-xs text-slate-muted">
                    {new Date(member.joinedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </td>

                {/* Remove action */}
                <td className="px-4 py-4">
                  <button
                    onClick={() => handleRemove(member)}
                    className="p-2 text-slate-muted hover:text-red-danger hover:bg-red-danger/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Remove member"
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invite modal */}
      {showInviteModal && <InviteModal onClose={() => setShowInviteModal(false)} />}
    </div>
  );
}
