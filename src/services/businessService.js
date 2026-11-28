import api from './api';

export const businessService = {
  getRecords: async (filters = {}) => {
    const params = {};
    if (filters.type && filters.type !== 'all') params.type = filters.type;
    if (filters.category && filters.category !== 'all') params.category = filters.category;
    if (filters.startDate) params.startDate = filters.startDate;
    if (filters.endDate) params.endDate = filters.endDate;

    const res = await api.get('/api/v1/business/records', { params });
    return res.data?.data?.records || [];
  },

  createRecord: async (recordData) => {
    const res = await api.post('/api/v1/business/records', recordData);
    return res.data?.data?.record;
  },

  getSummary: async (timeframe = {}) => {
    const params = {};
    if (timeframe.startDate) params.startDate = timeframe.startDate;
    if (timeframe.endDate) params.endDate = timeframe.endDate;

    const res = await api.get('/api/v1/business/summary', { params });
    return res.data?.data || {
      totalSales: 0,
      totalExpenses: 0,
      netProfit: 0,
      transactionCount: 0,
      categoryBreakdown: {},
      records: [],
    };
  },

  deleteRecord: async (id) => {
    const res = await api.delete(`/api/v1/business/records/${id}`);
    return res.data?.data?.record;
  },
};
