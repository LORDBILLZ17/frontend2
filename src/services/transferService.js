import api from './api';

const transferService = {
  makeTransfer: async (transferData) => {
    return await api.post('/transfers', transferData);
  },

  getTransactionHistory: async (accountId, limit = 50) => {
    return await api.get(`/transfers/${accountId}/transactions`, {
      params: { limit }
    });
  }
};

export default transferService;