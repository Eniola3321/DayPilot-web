import api from './api';

export const aiService = {
  /**
   * Generates an AI-optimized schedule based on user's active tasks
   */
  generateDailyPlan: async (date) => {
    const res = await api.post('/api/v1/plans/generate-plan', { date });
    return res.data?.data?.plan;
  },

  /**
   * Fetches saved daily plans
   */
  getPlans: async () => {
    const res = await api.get('/api/v1/plans');
    return res.data?.data?.plans || [];
  },

  /**
   * Fetches single plan by ID
   */
  getPlanById: async (id) => {
    const res = await api.get(`/api/v1/plans/${id}`);
    return res.data?.data?.plan;
  },

  /**
   * AI Study Assistant: Explain topic
   */
  explainStudyTopic: async (topic, level = 'intermediate', notes = '') => {
    const res = await api.post('/api/v1/study/explain', { topic, level, notes });
    return res.data?.data;
  },

  /**
   * AI Study Assistant: Generate revision questions
   */
  generateRevisionQuestions: async (topic, content = '') => {
    const res = await api.post('/api/v1/study/questions', { topic, content });
    return res.data?.data;
  },

  /**
   * AI Study Assistant: Generate study roadmap
   */
  generateStudyPlan: async (topic, availableHours = 4) => {
    const res = await api.post('/api/v1/study/plans', { topic, availableHours: Number(availableHours) });
    return res.data?.data;
  },

  /**
   * AI Business Assistant: Generate business financial insights
   */
  generateBusinessInsights: async (timeframe = {}) => {
    const res = await api.post('/api/v1/business/insights', null, { params: timeframe });
    return res.data?.data;
  },
};
