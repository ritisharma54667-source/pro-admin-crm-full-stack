/**
 * FILE: src/store/leadsStore.js
 * REAL BACKEND: leads are now fetched from and persisted to the API
 * (backend/ — SQLite-backed), scoped to the logged-in user. No more
 * localStorage-as-database and no more bundled mock dataset by default.
 */
import { create } from 'zustand';
import { apiClient, apiErrorMessage } from '@/services/api';
import { mockLeads } from '@/utils/mockLeads';

const PS = 8;

export const useLeadsStore = create((set, get) => ({
  // ---- STATE ----
  leads: [],
  isLoading: false,
  error: null,
  searchQuery: '', filterStatus: 'All', filterPriority: 'All', filterOwner: 'All',
  sortBy: 'createdAt', sortOrder: 'desc', currentPage: 1, selectedIds: [],
  drawerLeadId: null, modalMode: null, editingLead: null, showDeleteConfirm: false, deleteTargetIds: [],

  // ---- DERIVED SELECTORS ----
  getFilteredLeads: () => {
    const { leads, searchQuery, filterStatus, filterPriority, filterOwner, sortBy, sortOrder } = get();
    let r = [...leads];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      r = r.filter(l => l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q) || l.company.toLowerCase().includes(q));
    }
    if (filterStatus !== 'All') r = r.filter(l => l.status === filterStatus);
    if (filterPriority !== 'All') r = r.filter(l => l.priority === filterPriority);
    if (filterOwner !== 'All') r = r.filter(l => l.owner === filterOwner);
    r.sort((a, b) => {
      let av = a[sortBy] ?? '', bv = b[sortBy] ?? '';
      if (typeof av === 'string') av = av.toLowerCase();
      if (typeof bv === 'string') bv = bv.toLowerCase();
      if (av < bv) return sortOrder === 'asc' ? -1 : 1;
      if (av > bv) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
    return r;
  },
  getPaginatedLeads: () => { const f = get().getFilteredLeads(); const s = (get().currentPage - 1) * PS; return f.slice(s, s + PS); },
  getTotalPages: () => Math.max(1, Math.ceil(get().getFilteredLeads().length / PS)),
  getStatusCounts: () => {
    const { leads } = get();
    const c = { All: leads.length };
    ['New', 'Contacted', 'Qualified', 'Won', 'Lost'].forEach(s => { c[s] = leads.filter(l => l.status === s).length; });
    return c;
  },

  // ---- DATA ACTIONS (all hit the real API) ----
  loadLeads: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await apiClient.get('/leads');
      set({ leads: data.leads, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: apiErrorMessage(err, 'Could not load leads') });
    }
  },

  addLead: async (data) => {
    const { data: res } = await apiClient.post('/leads', data);
    set(s => ({ leads: [res.lead, ...s.leads] }));
    return res.lead;
  },
  updateLead: async (id, u) => {
    const { data: res } = await apiClient.put(`/leads/${id}`, u);
    set(s => ({ leads: s.leads.map(l => l.id === id ? res.lead : l) }));
  },
  deleteLeads: async (ids) => {
    await apiClient.post('/leads/bulk-delete', { ids });
    set(s => ({ leads: s.leads.filter(l => !ids.includes(l.id)), selectedIds: [] }));
  },

  // Creates the demo leads as REAL rows via the API (on top of whatever's
  // already there) — handy for demos/screenshots, never loaded automatically.
  seedSampleData: async () => {
    const created = [];
    for (const lead of mockLeads) {
      const { name, email, phone, company, status, priority, owner, source, value, notes } = lead;
      const { data } = await apiClient.post('/leads', { name, email, phone, company, status, priority, owner, source, value, notes });
      created.push(data.lead);
    }
    set(s => ({ leads: [...created, ...s.leads] }));
  },
  // Permanently deletes every lead this user has via the real API.
  clearAllLeads: async () => {
    const ids = get().leads.map(l => l.id);
    if (ids.length) await apiClient.post('/leads/bulk-delete', { ids });
    set({ leads: [] });
  },

  // ---- FILTER / UI ACTIONS ----
  setSearch: (q) => set({ searchQuery: q, currentPage: 1 }),
  setFilterStatus: (v) => set({ filterStatus: v, currentPage: 1 }),
  setFilterPriority: (v) => set({ filterPriority: v, currentPage: 1 }),
  setFilterOwner: (v) => set({ filterOwner: v, currentPage: 1 }),
  resetFilters: () => set({ searchQuery: '', filterStatus: 'All', filterPriority: 'All', filterOwner: 'All', currentPage: 1 }),
  setSort: (col) => { const { sortBy, sortOrder } = get(); set(sortBy === col ? { sortOrder: sortOrder === 'asc' ? 'desc' : 'asc' } : { sortBy: col, sortOrder: 'asc' }); },
  setPage: (p) => set({ currentPage: p }),
  toggleSelectLead: (id) => set(s => ({ selectedIds: s.selectedIds.includes(id) ? s.selectedIds.filter(i => i !== id) : [...s.selectedIds, id] })),
  selectAll: () => set(s => ({ selectedIds: get().getPaginatedLeads().map(l => l.id) })),
  clearSelection: () => set({ selectedIds: [] }),
  openDrawer: (id) => set({ drawerLeadId: id }), closeDrawer: () => set({ drawerLeadId: null }),
  openAddModal: () => set({ modalMode: 'add', editingLead: null }),
  openEditModal: (lead) => set({ modalMode: 'edit', editingLead: lead }),
  closeModal: () => set({ modalMode: null, editingLead: null }),
  confirmDelete: (ids) => set({ showDeleteConfirm: true, deleteTargetIds: ids }),
  cancelDelete: () => set({ showDeleteConfirm: false, deleteTargetIds: [] }),
}));
