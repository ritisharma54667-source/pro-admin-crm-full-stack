/**
 * FILE: src/components/settings/ProfileSettings.jsx
 * PURPOSE: Edit profile — name, email, phone, job title, timezone, bio
 */
import React from 'react';
import { Camera } from 'lucide-react';
import { useSettingsStore } from '@/store/settingsStore';
import { useUIStore } from '@/store/uiStore';

const inputCls = 'w-full px-3 py-2.5 bg-slate-elevated border border-slate-border text-slate-text text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-accent placeholder-slate-faint transition-colors';
const labelCls = 'block text-sm font-medium text-slate-text mb-2';

const TIMEZONES = [
  'UTC-8:00 (PST)', 'UTC-5:00 (EST)', 'UTC+0:00 (GMT)',
  'UTC+1:00 (CET)', 'UTC+5:30 (IST)', 'UTC+8:00 (SGT)', 'UTC+9:00 (JST)',
];

export function ProfileSettings() {
  const { profile, profileSaving, updateProfileField, saveProfile } = useSettingsStore();
  const { addToast } = useUIStore();

  const handleSave = async () => {
    const result = await saveProfile();
    if (result.success) addToast({ type: 'success', message: 'Profile saved!', duration: 3000 });
    else addToast({ type: 'error', message: 'Failed to save profile.', duration: 4000 });
  };

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-slate-text mb-1">Profile Settings</h2>
      <p className="text-sm text-slate-muted mb-6">Update your personal information and preferences.</p>

      {/* Avatar section */}
      <div className="flex items-center gap-5 mb-8 pb-6 border-b border-slate-border">
        <div className="relative">
          <div className="w-20 h-20 bg-blue-accent/20 border-2 border-blue-accent/30 rounded-2xl flex items-center justify-center text-blue-accent text-2xl font-bold">
            {profile.avatar}
          </div>
          <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-accent rounded-full flex items-center justify-center border-2 border-slate-card hover:bg-blue-dark transition-colors">
            <Camera size={13} className="text-white" />
          </button>
        </div>
        <div>
          <p className="text-base font-semibold text-slate-text">{profile.name}</p>
          <p className="text-sm text-slate-muted">{profile.email}</p>
          <p className="text-xs text-slate-faint mt-1">{profile.jobTitle}</p>
        </div>
      </div>

      {/* Form fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls}>Full Name</label>
          <input value={profile.name} onChange={e => updateProfileField('name', e.target.value)} className={inputCls} placeholder="Your full name" />
        </div>
        <div>
          <label className={labelCls}>Email Address</label>
          <input value={profile.email} onChange={e => updateProfileField('email', e.target.value)} className={inputCls} type="email" placeholder="you@example.com" />
        </div>
        <div>
          <label className={labelCls}>Phone Number</label>
          <input value={profile.phone} onChange={e => updateProfileField('phone', e.target.value)} className={inputCls} placeholder="+1 555 000 0000" />
        </div>
        <div>
          <label className={labelCls}>Job Title</label>
          <input value={profile.jobTitle} onChange={e => updateProfileField('jobTitle', e.target.value)} className={inputCls} placeholder="Sales Director" />
        </div>
        <div>
          <label className={labelCls}>Timezone</label>
          <select value={profile.timezone} onChange={e => updateProfileField('timezone', e.target.value)} className={inputCls + ' appearance-none cursor-pointer'}>
            {TIMEZONES.map(tz => <option key={tz}>{tz}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Bio</label>
          <textarea value={profile.bio} onChange={e => updateProfileField('bio', e.target.value)} rows={3} className={inputCls + ' resize-none'} placeholder="A short bio about yourself..." />
        </div>
      </div>

      {/* Save button */}
      <div className="flex justify-end mt-6 pt-5 border-t border-slate-border">
        <button onClick={handleSave} disabled={profileSaving} className="px-6 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60">
          {profileSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
