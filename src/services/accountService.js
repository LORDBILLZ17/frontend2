import api from './api';

const accountService = {
  getAllAccounts: async () => {
    return await api.get('/accounts');
  },

  getAccountDetails: async (accountId) => {
    return await api.get(`/accounts/${accountId}`);
  },

  getBalance: async (accountId) => {
    return await api.get(`/accounts/${accountId}/balance`);
  }
};

export default accountService;