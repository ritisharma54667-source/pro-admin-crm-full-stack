/**
 * FILE: src/store/tasksStore.js
 * REAL BACKEND: tasks are now fetched from and persisted to the API
 * (backend/ — SQLite-backed), scoped to the logged-in user.
 */
import { create } from 'zustand';
import { apiClient, apiErrorMessage } from '@/services/api';

// Demo tasks — only loaded when seedSampleData() is called, never automatically.
const mockTasks = [
  { title: 'Follow-up call with Raj Mehta', dueDate: '2024-06-05', priority: 'High', owner: 'Sarah Johnson', status: 'Pending', relatedTo: 'FinanceHub', notes: 'Discuss pricing' },
  { title: 'Send proposal to NovaCorp', dueDate: '2024-06-06', priority: 'High', owner: 'Mike Chen', status: 'Pending', relatedTo: 'NovaCorp', notes: 'Include enterprise tier' },
  { title: 'Review Q2 pipeline with team', dueDate: '2024-06-03', priority: 'Medium', owner: 'Sarah Johnson', status: 'Overdue', relatedTo: 'Internal', notes: '' },
  { title: 'Update customer notes for GlobalTech', dueDate: '2024-06-07', priority: 'Low', owner: 'Aditya Roy', status: 'Pending', relatedTo: 'GlobalTech', notes: 'Add call transcript' },
  { title: 'Onboarding docs for CloudWave', dueDate: '2024-06-08', priority: 'Medium', owner: 'Mike Chen', status: 'Pending', relatedTo: 'CloudWave', notes: '' },
  { title: 'Demo prep for DataSoft AI', dueDate: '2024-06-04', priority: 'High', owner: 'Sarah Johnson', status: 'Completed', relatedTo: 'DataSoft AI', notes: 'Slides ready' },
  { title: 'Contract review — LogisticsPro', dueDate: '2024-06-04', priority: 'Urgent', owner: 'Aditya Roy', status: 'Completed', relatedTo: 'LogisticsPro', notes: 'Legal signed off' },
  { title: 'Cold outreach — InsuranceWorld', dueDate: '2024-06-10', priority: 'Low', owner: 'Mike Chen', status: 'Pending', relatedTo: 'InsuranceWorld', notes: '' },
  { title: 'Schedule demo — PropTech', dueDate: '2024-06-05', priority: 'High', owner: 'Mike Chen', status: 'Pending', relatedTo: 'PropTech', notes: 'Book Zoom link' },
  { title: 'Monthly sales report', dueDate: '2024-06-09', priority: 'Medium', owner: 'Sarah Johnson', status: 'Pending', relatedTo: 'Internal', notes: '' },
  { title: 'Follow up — EdTech India trial', dueDate: '2024-06-02', priority: 'Low', owner: 'Sarah Johnson', status: 'Overdue', relatedTo: 'EdTech India', notes: '' },
  { title: 'Renew MedCare annual contract', dueDate: '2024-06-12', priority: 'Urgent', owner: 'Aditya Roy', status: 'Pending', relatedTo: 'MedCare', notes: 'Renewal due soon' },
];

export const useTasksStore = create((set, get) => ({
  // ---- STATE ----
  tasks: [],
  isLoading: false,
  error: null,
  filterStatus: 'All', filterPriority: 'All', filterOwner: 'All',
  modalMode: null, editingTask: null, showDeleteConfirm: false, deleteTargetId: null,

  // ---- DERIVED SELECTORS ----
  getFilteredTasks: () => {
    const { tasks, filterStatus, filterPriority, filterOwner } = get();
    let r = [...tasks];
    if (filterStatus !== 'All') r = r.filter(t => t.status === filterStatus);
    if (filterPriority !== 'All') r = r.filter(t => t.priority === filterPriority);
    if (filterOwner !== 'All') r = r.filter(t => t.owner === filterOwner);
    return r;
  },
  getStatusCounts: () => {
    const { tasks } = get();
    return { All: tasks.length, Pending: tasks.filter(t => t.status === 'Pending').length, Completed: tasks.filter(t => t.status === 'Completed').length, Overdue: tasks.filter(t => t.status === 'Overdue').length };
  },

  // ---- DATA ACTIONS (all hit the real API) ----
  loadTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await apiClient.get('/tasks');
      set({ tasks: data.tasks, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: apiErrorMessage(err, 'Could not load tasks') });
    }
  },

  addTask: async (data) => {
    const { data: res } = await apiClient.post('/tasks', data);
    set(s => ({ tasks: [res.task, ...s.tasks] }));
    return res.task;
  },
  updateTask: async (id, u) => {
    const { data: res } = await apiClient.put(`/tasks/${id}`, u);
    set(s => ({ tasks: s.tasks.map(t => t.id === id ? res.task : t) }));
  },
  toggleComplete: async (id) => {
    const task = get().tasks.find(t => t.id === id);
    if (!task) return;
    const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    const { data: res } = await apiClient.put(`/tasks/${id}`, { status: nextStatus });
    set(s => ({ tasks: s.tasks.map(t => t.id === id ? res.task : t) }));
  },
  deleteTask: async (id) => {
    await apiClient.delete(`/tasks/${id}`);
    set(s => ({ tasks: s.tasks.filter(t => t.id !== id) }));
  },

  // Creates the demo tasks as REAL rows via the API.
  seedSampleData: async () => {
    const created = [];
    for (const task of mockTasks) {
      const { data } = await apiClient.post('/tasks', task);
      created.push(data.task);
    }
    set(s => ({ tasks: [...created, ...s.tasks] }));
  },
  // Permanently deletes every task this user has via the real API.
  clearAllTasks: async () => {
    const ids = get().tasks.map(t => t.id);
    await Promise.all(ids.map(id => apiClient.delete(`/tasks/${id}`)));
    set({ tasks: [] });
  },

  // ---- FILTER / UI ACTIONS ----
  setFilterStatus: (v) => set({ filterStatus: v }),
  setFilterPriority: (v) => set({ filterPriority: v }),
  setFilterOwner: (v) => set({ filterOwner: v }),
  openAddModal: () => set({ modalMode: 'add', editingTask: null }),
  openEditModal: (task) => set({ modalMode: 'edit', editingTask: task }),
  closeModal: () => set({ modalMode: null, editingTask: null }),
  confirmDelete: (id) => set({ showDeleteConfirm: true, deleteTargetId: id }),
  cancelDelete: () => set({ showDeleteConfirm: false, deleteTargetId: null }),
}));
