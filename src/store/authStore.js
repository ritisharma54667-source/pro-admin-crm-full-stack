/**
 * FILE: src/store/authStore.js
 * REAL AUTH — talks to the backend's /api/auth endpoints. No hardcoded
 * demo credentials, no fake localStorage-only "mock_token". Login and
 * register call the real API, which checks a real database and returns a
 * real signed JWT. That token is what's stored and sent on every request.
 */
import { create } from 'zustand';
import { apiClient, apiErrorMessage } from '@/services/api';

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true, // true until initializeAuth() resolves, so routes don't flash to /login
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await apiClient.post('/auth/login', { email, password });
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      set({ user: data.user, isAuthenticated: true, isLoading: false, error: null });
      return { success: true };
    } catch (err) {
      const message = apiErrorMessage(err, 'Invalid email or password');
      set({ isLoading: false, error: message });
      return { success: false, error: message };
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await apiClient.post('/auth/register', { name, email, password });
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      set({ user: data.user, isAuthenticated: true, isLoading: false, error: null });
      return { success: true };
    } catch (err) {
      const message = apiErrorMessage(err, 'Could not create your account');
      set({ isLoading: false, error: message });
      return { success: false, error: message };
    }
  },

  logout: () => {
    // Stateless JWT — discarding it client-side is what actually logs the
    // user out. We still ping the backend for symmetry / future session support.
    apiClient.post('/auth/logout').catch(() => {});
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false });
  },

  // Runs once on app load. If a token is saved, verify it against the
  // backend (not just "does localStorage have something") before trusting
  // it — this also refreshes the user's profile in case it changed elsewhere.
  initializeAuth: async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      set({ isLoading: false });
      return;
    }
    try {
      const { data } = await apiClient.get('/auth/me');
      localStorage.setItem('user', JSON.stringify(data.user));
      set({ user: data.user, isAuthenticated: true, isLoading: false });
    } catch {
      // token invalid/expired — clear it and send the user back to login
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  clearError: () => set({ error: null }),

  // Persists profile edits (name/email/phone/etc.) to the real backend,
  // then updates local state so Sidebar/Topbar/Settings reflect it instantly.
  updateUser: async (data) => {
    try {
      const { data: res } = await apiClient.put('/auth/profile', data);
      localStorage.setItem('user', JSON.stringify(res.user));
      set({ user: res.user });
      return { success: true };
    } catch (err) {
      const message = apiErrorMessage(err, 'Could not save profile changes');
      set({ error: message });
      return { success: false, error: message };
    }
  },

  changePassword: async (currentPassword, newPassword) => {
    try {
      await apiClient.post('/auth/change-password', { currentPassword, newPassword });
      return { success: true };
    } catch (err) {
      return { success: false, error: apiErrorMessage(err, 'Could not change password') };
    }
  },
}));
