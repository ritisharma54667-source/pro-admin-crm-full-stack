/**
 * FILE: src/components/settings/DataSettings.jsx
 * PURPOSE: Lets you load the original demo leads/deals/tasks back in (handy
 *          for screenshots or showing the CRM off populated) or wipe
 *          everything back to a clean slate for a real buyer/user.
 *
 *          This is the direct fix for "everything is hardcoded, the buyer
 *          will see fake data before they fill anything in" — by default the
 *          CRM now starts empty; this tab is the only place demo data ever
 *          gets loaded, and only when someone clicks the button.
 */
import React, { useState } from 'react';
import { Database, Sparkles, Trash2, AlertTriangle } from 'lucide-react';
import { useLeadsStore } from '@/store/leadsStore';
import { usePipelineStore } from '@/store/pipelineStore';
import { useTasksStore } from '@/store/tasksStore';
import { useUIStore } from '@/store/uiStore';

export function DataSettings() {
  const { leads, seedSampleData: seedLeads, clearAllLeads } = useLeadsStore();
  const { deals, seedSampleData: seedDeals, clearAllDeals } = usePipelineStore();
  const { tasks, seedSampleData: seedTasks, clearAllTasks } = useTasksStore();
  const { addToast } = useUIStore();
  const [confirmClear, setConfirmClear] = useState(false);

  const handleLoadSample = async () => {
    await Promise.all([seedLeads(), seedDeals(), seedTasks()]);
    addToast({ type: 'success', message: 'Sample leads, deals, and tasks loaded.', duration: 3000 });
  };

  const handleClearAll = async () => {
    await Promise.all([clearAllLeads(), clearAllDeals(), clearAllTasks()]);
    setConfirmClear(false);
    addToast({ type: 'info', message: 'All data cleared — starting fresh.', duration: 3000 });
  };

  return (
    <div className="bg-slate-card border border-slate-border rounded-xl p-6">
      <div className="flex items-center gap-3 mb-1">
        <Database size={20} className="text-blue-accent" />
        <h2 className="text-lg font-semibold text-slate-text">Data</h2>
      </div>
      <p className="text-sm text-slate-muted mb-6">
        Your dashboard, leads, pipeline, and tasks are built entirely from real data you enter — nothing is hardcoded, and everything is saved on the server.
        Currently storing <span className="text-slate-text font-medium">{leads.length} leads</span>,{' '}
        <span className="text-slate-text font-medium">{deals.length} deals</span>, and{' '}
        <span className="text-slate-text font-medium">{tasks.length} tasks</span> for your account.
      </p>

      {/* Load sample data */}
      <div className="flex items-start justify-between gap-4 p-4 bg-slate-elevated rounded-lg border border-slate-border mb-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-accent/10 flex items-center justify-center flex-shrink-0">
            <Sparkles size={16} className="text-blue-accent" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-text">Load sample data</p>
            <p className="text-xs text-slate-muted mt-0.5 max-w-md">
              Populate the CRM with example leads, deals, and tasks — useful for demos or screenshots. Adds on top of anything you already have.
            </p>
          </div>
        </div>
        <button onClick={handleLoadSample} className="flex-shrink-0 px-3 py-2 bg-blue-accent text-white text-sm font-medium rounded-lg hover:bg-blue-light transition-colors">
          Load sample data
        </button>
      </div>

      {/* Clear all data */}
      <div className="flex items-start justify-between gap-4 p-4 bg-slate-elevated rounded-lg border border-slate-border">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-red-danger/10 flex items-center justify-center flex-shrink-0">
            <Trash2 size={16} className="text-red-danger" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-text">Clear all data</p>
            <p className="text-xs text-slate-muted mt-0.5 max-w-md">
              Permanently deletes every lead, deal, and task on this device. Use this before handing the CRM to a real user.
            </p>
          </div>
        </div>
        {confirmClear ? (
          <div className="flex items-center gap-2 flex-shrink-0">
            <button onClick={() => setConfirmClear(false)} className="px-3 py-2 text-sm font-medium text-slate-muted hover:text-slate-text transition-colors">Cancel</button>
            <button onClick={handleClearAll} className="flex items-center gap-1.5 px-3 py-2 bg-red-danger text-white text-sm font-medium rounded-lg hover:bg-red-danger/90 transition-colors">
              <AlertTriangle size={14} /> Confirm
            </button>
          </div>
        ) : (
          <button onClick={() => setConfirmClear(true)} className="flex-shrink-0 px-3 py-2 bg-slate-card border border-slate-border text-red-danger text-sm font-medium rounded-lg hover:bg-red-danger/10 transition-colors">
            Clear all data
          </button>
        )}
      </div>
    </div>
  );
}
