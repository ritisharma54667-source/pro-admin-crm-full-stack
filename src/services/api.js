import axios from 'axios';
import { API_BASE_URL } from '@/utils/constants';

export const apiClient = axios.create({ baseURL: API_BASE_URL, timeout: 10000 });

// Attach the real JWT (set by authStore on login/register) to every request.
apiClient.interceptors.request.use((req) => {
  const token = localStorage.getItem('auth_token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// If the backend ever says our token is invalid/expired, log the user out
// locally so the UI doesn't sit there pretending to be authenticated.
apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

/** Pulls a clean error message out of a failed apiClient call. */
export function apiErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  return err?.response?.data?.error || err?.message || fallback;
}
