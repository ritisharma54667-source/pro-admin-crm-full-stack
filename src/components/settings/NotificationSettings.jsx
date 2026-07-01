/**
 * FILE: src/components/settings/NotificationSettings.jsx
 * PURPOSE: Toggle email, push, and SMS notification preferences
 */
import React from 'react';
import { Mail, Bell, MessageSquare } from 'lucide-react';
import { useSettingsStore } from '@/store/settingsStore';
import { useUIStore } from '@/store/uiStore';

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${checked ? 'bg-blue-accent' : 'bg-slate-border'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );
}

function NotifSection({ icon: Icon, title, desc, items, notifications, toggleNotification }) {
  return (
    <div className="pb-6 mb-6 border-b border-slate-border last:border-0 last:mb-0 last:pb-0">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 bg-blue-accent/10 rounded-lg flex items-center justify-center">
          <Icon size={18} className="text-blue-accent" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-text">{title}</p>
          <p className="text-xs text-slate-muted">{desc}</p>
        </div>
      </div>
      <div className="space-y-3">
        {items.map(item => (
          <div key={item.key} className="flex items-center justify-between py-2 px-3 bg-slate-elevated rounded-lg">
            <div>
              <p className="text-sm text-slate-text">{item.label}</p>
              <p className="text-xs text-slate-muted">{item.desc}</p>
            </div>
            <Toggle checked={notifications[item.key]} onChange={() => toggleNotification(item.key)} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function NotificationSettings() {
  const { notifications, notifSaving, toggleNotification, saveNotifications } = useSettingsStore();
  const { addToast } = useUIStore();

  const handleSave = async () => {
    const result = await saveNotifications();
    if (result.success) addToast({ type: 'success', message: 'Notification preferences saved!', duration: 3000 });
  };

  const sections = [
    {
      icon: Mail, title: 'Email Notifications', desc: 'Receive updates via email',
      items: [
        { key: 'emailLeads',  label: 'New Leads',      desc: 'When a new lead is added' },
        { key: 'emailDeals',  label: 'Deal Updates',   desc: 'When a deal changes stage' },
        { key: 'emailTasks',  label: 'Task Reminders', desc: 'Before task due dates' },
        { key: 'emailWeekly', label: 'Weekly Summary', desc: 'Every Monday morning' },
      ],
    },
    {
      icon: Bell, title: 'Push Notifications', desc: 'In-app alerts and notifications',
      items: [
        { key: 'pushLeads',     label: 'New Leads',      desc: 'Real-time lead alerts' },
        { key: 'pushDeals',     label: 'Deal Updates',   desc: 'Pipeline stage changes' },
        { key: 'pushTasks',     label: 'Task Alerts',    desc: 'Task assigned to you' },
        { key: 'pushReminders', label: 'Reminders',      desc: 'Follow-up reminders' },
      ],
    },
    {
      icon: MessageSquare, title: 'SMS Notifications', desc: 'Text messages for urgent alerts',
      items: [
        { key: 'smsReminders', label: 'Task Reminders', desc: 'Urgent task reminders only' },
        { key: 'smsDeals',     label: 'Deal Alerts',    desc: 'High-value deal changes' },
      ],
    },
  ];

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-6">
      <h2 className="text-lg font-bold text-slate-text mb-1">Notification Settings</h2>
      <p className="text-sm text-slate-muted mb-6">Choose how and when you receive alerts.</p>

      {sections.map(s => (
        <NotifSection key={s.title} {...s} notifications={notifications} toggleNotification={toggleNotification} />
      ))}

      <div className="flex justify-end mt-6 pt-5 border-t border-slate-border">
        <button onClick={handleSave} disabled={notifSaving} className="px-6 py-2.5 bg-blue-accent hover:bg-blue-dark text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60">
          {notifSaving ? 'Saving...' : 'Save Preferences'}
        </button>
      </div>
    </div>
  );
}
