import api from './axios';

export const getAllUsers = async () => {
  const response = await api.get('/api/users');
  return response.data;
};

export const getUserProfile = async (id) => {
  const response = await api.get(`/api/users/${id}`);
  return response.data;
};

export const updateUserProfile = async (id, updateData) => {
  const response = await api.put(`/api/users/update/${id}`, updateData);
  return response.data;
};

export const deleteUserProfile = async (id) => {
  const response = await api.delete(`/api/users/delete/${id}`);
  return response.data;
};
