import api, { API_BASE_URL } from './api';

export const authService = {
  /**
   * Returns the backend Google OAuth redirect endpoint
   */
  getGoogleAuthUrl: () => {
    return `${API_BASE_URL}/api/v1/auth/google`;
  },

  /**
   * Get current authenticated user profile
   */
  getMe: async () => {
    const response = await api.get('/api/v1/auth/me');
    return response.data?.data?.user;
  },

  /**
   * Logout from backend session
   */
  logout: async () => {
    try {
      await api.post('/api/v1/auth/logout');
    } catch {
      // Even if network fails, client token will be cleared
    }
  },
};
