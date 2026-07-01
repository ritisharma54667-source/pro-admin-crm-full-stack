/**
 * FILE: src/pages/SettingsPage.jsx
 * PURPOSE: Full settings page with sidebar navigation and content panels
 * ROUTE: /settings
 *
 * TABS:
 * - Profile — personal info, avatar, timezone
 * - Notifications — email, push, SMS toggles
 * - Company — org details, industry, currency
 * - Team — members, roles, invite modal
 * - Roles & Access — permission matrix per role
 */
import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { SettingsSidebar } from '@/components/settings/SettingsSidebar';
import { ProfileSettings } from '@/components/settings/ProfileSettings';
import { NotificationSettings } from '@/components/settings/NotificationSettings';
import { CompanySettings } from '@/components/settings/CompanySettings';
import { TeamSettings } from '@/components/settings/TeamSettings';
import { RolesSettings } from '@/components/settings/RolesSettings';
import { DataSettings } from '@/components/settings/DataSettings';
import { useSettingsStore } from '@/store/settingsStore';

// Map each tab ID to its content component
const TAB_CONTENT = {
  profile:       ProfileSettings,
  notifications: NotificationSettings,
  company:       CompanySettings,
  team:          TeamSettings,
  roles:         RolesSettings,
  data:          DataSettings,
};

export function SettingsPage() {
  const { activeTab } = useSettingsStore();
  const ContentComponent = TAB_CONTENT[activeTab] || ProfileSettings;

  return (
    <MainLayout
      pageTitle="Settings"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Settings', active: true },
      ]}
    >
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left sidebar navigation */}
        <SettingsSidebar />

        {/* Right content panel */}
        <div className="flex-1 min-w-0">
          <ContentComponent />
        </div>
      </div>
    </MainLayout>
  );
}
