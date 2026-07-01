import React, { useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { LeadsQuickStats } from '@/components/leads/LeadsQuickStats';
import { LeadsToolbar } from '@/components/leads/LeadsToolbar';
import { StatusFilter } from '@/components/leads/StatusFilter';
import { LeadsTable } from '@/components/leads/LeadsTable';
import { LeadDrawer } from '@/components/leads/LeadDrawer';
import { LeadModal } from '@/components/leads/LeadModal';
import { DeleteConfirm } from '@/components/leads/DeleteConfirm';
import { useLeadsStore } from '@/store/leadsStore';
export function LeadsPage() {
  const { loadLeads } = useLeadsStore();
  useEffect(()=>{ loadLeads(); },[]);
  return (
    <MainLayout pageTitle="Leads" breadcrumbs={[{label:'Home',href:'/'},{label:'Leads',active:true}]}>
      <LeadsQuickStats/><LeadsToolbar/><StatusFilter/><LeadsTable/>
      <LeadDrawer/><LeadModal/><DeleteConfirm/>
    </MainLayout>
  );
}
