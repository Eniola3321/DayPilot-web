import api from './api';

export const reminderService = {
  getReminders: async (filters = {}) => {
    const params = {};
    if (filters.completed !== undefined && filters.completed !== 'all') {
      params.completed = filters.completed === true || filters.completed === 'true';
    }
    if (filters.upcoming) params.upcoming = true;
    if (filters.overdue) params.overdue = true;

    const res = await api.get('/api/v1/reminders', { params });
    return res.data?.data?.reminders || [];
  },

  createReminder: async (data) => {
    const res = await api.post('/api/v1/reminders', data);
    return res.data?.data?.reminder;
  },

  updateReminder: async (id, data) => {
    const res = await api.patch(`/api/v1/reminders/${id}`, data);
    return res.data?.data?.reminder;
  },

  deleteReminder: async (id) => {
    const res = await api.delete(`/api/v1/reminders/${id}`);
    return res.data?.data?.reminder;
  },
};
