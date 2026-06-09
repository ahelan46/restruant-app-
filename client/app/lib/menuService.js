import api from './api';

export const getMenuCategories = async () => {
  const response = await api.get('/api/menu/categories/');
  return response.data;
};

export const createMenuCategory = async (data) => {
  const response = await api.post('/api/menu/categories/', data);
  return response.data;
};

export const getMenuItems = async (branchId = null) => {
  const url = branchId ? `/api/menu/items/?branch_id=${branchId}` : '/api/menu/items/';
  const response = await api.get(url);
  return response.data;
};

export const createMenuItem = async (data) => {
  const response = await api.post('/api/menu/items/', data);
  return response.data;
};

export const updateMenuItem = async (id, data) => {
  const response = await api.patch(`/api/menu/items/${id}/`, data);
  return response.data;
};

export const deleteMenuItem = async (id) => {
  const response = await api.delete(`/api/menu/items/${id}/`);
  return response.data;
};

export const getBranchPrices = async (branchId) => {
  const response = await api.get(`/api/menu/branch-prices/?branch_id=${branchId}`);
  return response.data;
};

export const setBranchPrice = async (data) => {
  // data should contain { branch, menu_item, price, is_available }
  // We'll check if it exists first, but a proper implementation would use an upsert/create-or-update
  const response = await api.post('/api/menu/branch-prices/', data);
  return response.data;
};
