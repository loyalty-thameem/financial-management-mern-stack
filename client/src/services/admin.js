import api from './api';

export const fetchUsers = async () => {
  const { data } = await api.get('/admin/users');
  return data;
};

export const blockUser = async (id) => {
  const { data } = await api.put(`/admin/users/${id}/block`);
  return data;
};

export const unblockUser = async (id) => {
  const { data } = await api.put(`/admin/users/${id}/unblock`);
  return data;
};

export const fetchPlatformStats = async () => {
  const { data } = await api.get('/admin/stats');
  return data;
};
