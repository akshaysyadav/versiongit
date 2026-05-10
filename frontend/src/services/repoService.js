import api from './axios';

export const getAllRepos = async () => {
  const response = await api.get('/api/repos');
  return response.data;
};

export const getRepoById = async (id) => {
  const response = await api.get(`/api/repos/${id}`);
  return response.data;
};

export const getUserRepos = async (userId) => {
  const response = await api.get(`/api/repos/user/${userId}`);
  return response.data;
};

export const searchRepos = async (name) => {
  const response = await api.get(`/api/repos/search/${name}`);
  return response.data;
};

export const createRepo = async (repoData) => {
  const response = await api.post('/api/repos/create', repoData);
  return response.data;
};

export const updateRepo = async (id, updateData) => {
  const response = await api.put(`/api/repos/update/${id}`, updateData);
  return response.data;
};

export const deleteRepo = async (id) => {
  const response = await api.delete(`/api/repos/delete/${id}`);
  return response.data;
};

export const toggleVisibility = async (id) => {
  const response = await api.patch(`/api/repos/toggle/${id}`);
  return response.data;
};
