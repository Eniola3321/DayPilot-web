import api from './api';

export const studyService = {
  getNotes: async () => {
    const res = await api.get('/api/v1/study/notes');
    return res.data?.data?.notes || [];
  },

  getNoteById: async (id) => {
    const res = await api.get(`/api/v1/study/notes/${id}`);
    return res.data?.data?.note;
  },

  createNote: async (noteData) => {
    const res = await api.post('/api/v1/study/notes', noteData);
    return res.data?.data?.note;
  },

  deleteNote: async (id) => {
    const res = await api.delete(`/api/v1/study/notes/${id}`);
    return res.data?.data?.note;
  },
};
