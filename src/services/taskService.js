import api from './api';

export const taskService = {
  getTasks: async (filters = {}) => {
    const params = {};
    if (filters.priority && filters.priority !== 'all') params.priority = filters.priority;
    if (filters.category && filters.category !== 'all') params.category = filters.category;
    if (filters.completed !== undefined && filters.completed !== 'all') {
      params.completed = filters.completed === true || filters.completed === 'true';
    }
    if (filters.search) params.search = filters.search;

    const res = await api.get('/api/v1/tasks', { params });
    return res.data?.data?.tasks || [];
  },

  getTaskById: async (id) => {
    const res = await api.get(`/api/v1/tasks/${id}`);
    return res.data?.data?.task;
  },

  createTask: async (taskData) => {
    const res = await api.post('/api/v1/tasks', taskData);
    return res.data?.data?.task;
  },

  updateTask: async (id, updateData) => {
    const res = await api.patch(`/api/v1/tasks/${id}`, updateData);
    return res.data?.data?.task;
  },

  deleteTask: async (id) => {
    const res = await api.delete(`/api/v1/tasks/${id}`);
    return res.data?.data?.task;
  },
};
