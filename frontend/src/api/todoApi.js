import axios from 'axios';

const API_URL = 'http://localhost:3000/api'; 

// ===== TODOS =====
export const getTodos = async (params) => {
  const res = await axios.get(`${API_URL}/todos`, { params });
  return res.data; 
};

export const createTodo = async (todoData) => {
  const res = await axios.post(`${API_URL}/todos`, todoData);
  return res.data;
};

export const updateTodo = async (id, todoData) => {
  const res = await axios.put(`${API_URL}/todos/${id}`, todoData);
  return res.data;
};

export const deleteTodo = async (id) => {
  const res = await axios.delete(`${API_URL}/todos/${id}`);
  return res.data;
};

export const toggleTodoCompletion = async (id) => {
  const res = await axios.patch(`${API_URL}/todos/${id}/toggle`);
  return res.data;
};

// ===== CATEGORIES =====
export const getCategories = async () => {
  const res = await axios.get(`${API_URL}/categories`);
  return res.data;
};

export const createCategory = async (categoryData) => {
  const res = await axios.post(`${API_URL}/categories`, categoryData);
  return res.data;
};

export const updateCategory = async (id, categoryData) => {
  const res = await axios.put(`${API_URL}/categories/${id}`, categoryData);
  return res.data;
};

export const deleteCategory = async (id) => {
  const res = await axios.delete(`${API_URL}/categories/${id}`);
  return res.data;
};
