/**
 * FILE: src/store/pipelineStore.js
 * REAL BACKEND: deals are now fetched from and persisted to the API
 * (backend/ — SQLite-backed), scoped to the logged-in user.
 */
import { create } from 'zustand';
import { apiClient, apiErrorMessage } from '@/services/api';
import { mockDeals } from '@/utils/mockDeals';

export const usePipelineStore = create((set, get) => ({
  // ---- STATE ----
  deals: [],
  isLoading: false,
  error: null,
  draggingId: null, dragOverStage: null,
  modalMode: null, editingDeal: null, showDeleteConfirm: false, deleteTargetId: null,

  // ---- DERIVED SELECTORS ----
  getDealsByStage: (stage) => get().deals.filter(d => d.stage === stage),
  getStageValue: (stage) => get().deals.filter(d => d.stage === stage).reduce((s, d) => s + (d.value || 0), 0),

  // ---- DATA ACTIONS (all hit the real API) ----
  loadDeals: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await apiClient.get('/deals');
      set({ deals: data.deals, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: apiErrorMessage(err, 'Could not load deals') });
    }
  },

  addDeal: async (data) => {
    const { data: res } = await apiClient.post('/deals', data);
    set(s => ({ deals: [res.deal, ...s.deals] }));
    return res.deal;
  },
  updateDeal: async (id, u) => {
    const { data: res } = await apiClient.put(`/deals/${id}`, u);
    set(s => ({ deals: s.deals.map(d => d.id === id ? res.deal : d) }));
  },
  deleteDeal: async (id) => {
    await apiClient.delete(`/deals/${id}`);
    set(s => ({ deals: s.deals.filter(d => d.id !== id) }));
  },
  moveDeal: async (dealId, stage) => {
    set({ draggingId: null, dragOverStage: null });
    const { data: res } = await apiClient.put(`/deals/${dealId}`, { stage });
    set(s => ({ deals: s.deals.map(d => d.id === dealId ? res.deal : d) }));
  },

  // Creates the demo deals as REAL rows via the API.
  seedSampleData: async () => {
    const created = [];
    for (const deal of mockDeals) {
      const { title, company, contact, stage, value, owner, probability, expectedCloseDate } = deal;
      const { data } = await apiClient.post('/deals', { title, company, contact, stage, value, owner, probability, expectedCloseDate });
      created.push(data.deal);
    }
    set(s => ({ deals: [...created, ...s.deals] }));
  },
  // Permanently deletes every deal this user has via the real API.
  clearAllDeals: async () => {
    const ids = get().deals.map(d => d.id);
    await Promise.all(ids.map(id => apiClient.delete(`/deals/${id}`)));
    set({ deals: [] });
  },

  // ---- DRAG STATE ----
  setDragging: (id) => set({ draggingId: id }),
  setDragOver: (stage) => set({ dragOverStage: stage }),
  clearDrag: () => set({ draggingId: null, dragOverStage: null }),
  openAddModal: (stage = 'Lead') => set({ modalMode: 'add', editingDeal: { stage } }),
  openEditModal: (deal) => set({ modalMode: 'edit', editingDeal: deal }),
  closeModal: () => set({ modalMode: null, editingDeal: null }),
  confirmDelete: (id) => set({ showDeleteConfirm: true, deleteTargetId: id }),
  cancelDelete: () => set({ showDeleteConfirm: false, deleteTargetId: null }),
}));
