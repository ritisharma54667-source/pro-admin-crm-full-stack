/**
 * FILE: src/pages/AnalyticsPage.jsx
 * PURPOSE: Full analytics and reports page
 * ROUTE: /analytics
 *
 * LAYOUT:
 * - 6 KPI summary cards
 * - Date range filter + CSV export buttons
 * - Revenue chart (full width)
 * - Conversion funnel + Sales rep performance (2 col)
 * - Lead source breakdown (full width)
 */
import React, { useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { AnalyticsKPIs } from '@/components/analytics/AnalyticsKPIs';
import { AnalyticsFilters } from '@/components/analytics/AnalyticsFilters';
import { RevenueChart } from '@/components/analytics/RevenueChart';
import { ConversionFunnel } from '@/components/analytics/ConversionFunnel';
import { SalesRepPerformance } from '@/components/analytics/SalesRepPerformance';
import { LeadSourceBreakdown } from '@/components/analytics/LeadSourceBreakdown';
import { useAnalyticsStore } from '@/store/analyticsStore';

export function AnalyticsPage() {
  const { loadAnalytics } = useAnalyticsStore();

  useEffect(() => { loadAnalytics(); }, []);

  return (
    <MainLayout
      pageTitle="Analytics"
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Analytics', active: true },
      ]}
    >
      {/* KPI summary row */}
      <AnalyticsKPIs />

      {/* Date filter + export */}
      <AnalyticsFilters />

      {/* Revenue chart — full width */}
      <div className="mb-6">
        <RevenueChart />
      </div>

      {/* Funnel + Team — 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <ConversionFunnel />
        <SalesRepPerformance />
      </div>

      {/* Lead source breakdown — full width */}
      <LeadSourceBreakdown />
    </MainLayout>
  );
}
