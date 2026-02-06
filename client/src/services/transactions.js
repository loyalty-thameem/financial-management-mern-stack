import api from './api';

export const fetchTransactions = async (params) => {
  const { data } = await api.get('/transactions', { params });
  return data;
};

export const fetchTransaction = async (id) => {
  const { data } = await api.get(`/transactions/${id}`);
  return data;
};

export const createTransaction = async (payload) => {
  const { data } = await api.post('/transactions', payload);
  return data;
};

export const updateTransaction = async (id, payload) => {
  const { data } = await api.put(`/transactions/${id}`, payload);
  return data;
};

export const deleteTransaction = async (id) => {
  const { data } = await api.delete(`/transactions/${id}`);
  return data;
};

export const fetchSummary = async (params) => {
  const { data } = await api.get('/transactions/summary', { params });
  return data;
};
