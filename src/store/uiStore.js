import { create } from 'zustand';
export const useUIStore = create((set) => ({
  isDarkMode:true, sidebarCollapsed:false, toasts:[],
  toggleDarkMode: () => set(s => ({isDarkMode:!s.isDarkMode})),
  toggleSidebar:  () => set(s => ({sidebarCollapsed:!s.sidebarCollapsed})),
  addToast: (toast) => {
    const id = `t_${Date.now()}`;
    set(s => ({toasts:[...s.toasts, {...toast, id}]}));
    if (toast.duration) setTimeout(() => set(s => ({toasts:s.toasts.filter(t=>t.id!==id)})), toast.duration);
    return id;
  },
  removeToast: (id) => set(s => ({toasts:s.toasts.filter(t=>t.id!==id)})),
  initializeUI: () => {},
}));
