import React, { useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { KanbanBoard } from '@/components/pipeline/KanbanBoard';
import { DealModal } from '@/components/pipeline/DealModal';
import { DealDeleteConfirm } from '@/components/pipeline/DealDeleteConfirm';
import { usePipelineStore } from '@/store/pipelineStore';
export function PipelinePage() {
  const { loadDeals } = usePipelineStore();
  useEffect(()=>{ loadDeals(); },[]);
  return (
    <MainLayout pageTitle="Pipeline" breadcrumbs={[{label:'Home',href:'/'},{label:'Pipeline',active:true}]}>
      <KanbanBoard/><DealModal/><DealDeleteConfirm/>
    </MainLayout>
  );
}
