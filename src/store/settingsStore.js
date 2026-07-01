/**
 * FILE: src/store/settingsStore.js
 * PURPOSE: All settings state — profile, notifications, company, team, roles
 */
import { create } from 'zustand';
import { useAuthStore } from './authStore';

const delay = (ms = 400) => new Promise(r => setTimeout(r, ms));
const getInitials = (name) => name?.split(' ').slice(0, 2).map(w => w[0]?.toUpperCase()).join('') || '?';

// ---- MOCK TEAM DATA ----
const mockTeam = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah@procrm.com', role: 'Admin',        avatar: 'SJ', status: 'Active',   joinedAt: '2023-01-15' },
  { id: 2, name: 'Mike Chen',     email: 'mike@procrm.com',  role: 'Sales Manager', avatar: 'MC', status: 'Active',   joinedAt: '2023-03-20' },
  { id: 3, name: 'Aditya Roy',    email: 'aditya@procrm.com',role: 'Sales Rep',     avatar: 'AR', status: 'Active',   joinedAt: '2023-06-10' },
  { id: 4, name: 'Priya Nair',    email: 'priya@procrm.com', role: 'Sales Rep',     avatar: 'PN', status: 'Inactive', joinedAt: '2023-09-05' },
  { id: 5, name: 'Demo User',     email: 'demo@crm.com',     role: 'Admin',         avatar: 'DU', status: 'Active',   joinedAt: '2024-01-01' },
];

const mockRoles = [
  { id: 'admin',    name: 'Admin',        permissions: ['all'],                                           color: 'text-red-danger',    bg: 'bg-red-danger/10' },
  { id: 'manager',  name: 'Sales Manager',permissions: ['leads','pipeline','tasks','analytics'],          color: 'text-amber-warning', bg: 'bg-amber-warning/10' },
  { id: 'rep',      name: 'Sales Rep',    permissions: ['leads','pipeline','tasks'],                      color: 'text-blue-accent',   bg: 'bg-blue-accent/10' },
  { id: 'viewer',   name: 'Viewer',       permissions: ['leads:read','pipeline:read','analytics:read'],   color: 'text-slate-muted',   bg: 'bg-slate-elevated' },
];

export const useSettingsStore = create((set, get) => ({

  // ---- STATE ----
  activeTab: 'profile',   // profile | notifications | company | team | roles | data

  // Profile
  profile: {
    name:     'Demo User',
    email:    'demo@crm.com',
    phone:    '+1 555 000 0000',
    jobTitle: 'Sales Director',
    timezone: 'UTC+5:30 (IST)',
    avatar:   'DU',
    bio:      'Passionate about closing deals and building customer relationships.',
  },
  profileSaving: false,

  // Notifications
  notifications: {
    emailLeads:     true,
    emailDeals:     true,
    emailTasks:     false,
    emailWeekly:    true,
    pushLeads:      true,
    pushDeals:      true,
    pushTasks:      true,
    pushReminders:  true,
    smsReminders:   false,
    smsDeals:       false,
  },
  notifSaving: false,

  // Company
  company: {
    name:       'ProCRM Inc.',
    website:    'https://procrm.com',
    industry:   'Software',
    size:       '11-50 employees',
    country:    'India',
    currency:   'USD',
    fiscalYear: 'January',
    logo:       'P',
  },
  companySaving: false,

  // Team
  team: mockTeam,
  teamLoading: false,
  showInviteModal: false,

  // Roles
  roles: mockRoles,

  // ---- ACTIONS ----

  setActiveTab: (tab) => set({ activeTab: tab }),

  // Update profile field
  updateProfileField: (field, value) =>
    set(s => ({ profile: { ...s.profile, [field]: value } })),

  saveProfile: async () => {
    set({ profileSaving: true });
    const { profile } = get();
    // Saving the profile actually updates the real logged-in user via the backend —
    // Sidebar/Topbar read from authStore.user, not from this local copy.
    const result = await useAuthStore.getState().updateUser({ name: profile.name, email: profile.email });
    set({ profileSaving: false });
    return result;
  },

  // Toggle notification setting
  toggleNotification: (key) =>
    set(s => ({ notifications: { ...s.notifications, [key]: !s.notifications[key] } })),

  saveNotifications: async () => {
    set({ notifSaving: true });
    await delay(500);
    set({ notifSaving: false });
    return { success: true };
  },

  // Update company field
  updateCompanyField: (field, value) =>
    set(s => ({ company: { ...s.company, [field]: value } })),

  saveCompany: async () => {
    set({ companySaving: true });
    await delay(600);
    set({ companySaving: false });
    return { success: true };
  },

  // Team actions
  inviteMember: async (data) => {
    await delay(600);
    const newMember = {
      ...data,
      id: Date.now(),
      avatar: data.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
      status: 'Active',
      joinedAt: new Date().toISOString().split('T')[0],
    };
    set(s => ({ team: [...s.team, newMember], showInviteModal: false }));
  },

  updateMemberRole: (id, role) =>
    set(s => ({ team: s.team.map(m => m.id === id ? { ...m, role } : m) })),

  removeMember: (id) =>
    set(s => ({ team: s.team.filter(m => m.id !== id) })),

  toggleMemberStatus: (id) =>
    set(s => ({
      team: s.team.map(m =>
        m.id === id
          ? { ...m, status: m.status === 'Active' ? 'Inactive' : 'Active' }
          : m
      ),
    })),

  setShowInviteModal: (v) => set({ showInviteModal: v }),
}));

// ---- LIVE SYNC ----
// PHASE 7 FIX: keep the Profile form's name/email in sync with whoever is
// actually logged in (authStore.user), instead of always showing the
// hardcoded "Demo User" defaults above.
function syncProfileFromAuthUser(user) {
  if (!user) return;
  useSettingsStore.setState(s => ({
    profile: { ...s.profile, name: user.name || s.profile.name, email: user.email || s.profile.email, avatar: getInitials(user.name) },
  }));
}
syncProfileFromAuthUser(useAuthStore.getState().user); // in case a user is already logged in when this module loads
useAuthStore.subscribe((state) => syncProfileFromAuthUser(state.user));
