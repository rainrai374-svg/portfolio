import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Contact API
export const submitContact = async (data: { name: string; email: string; message: string }) => {
  const response = await api.post('/contact', data);
  return response.data;
};

// Auth API
export const login = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const register = async (data: { email: string; password: string; name: string; registrationKey: string }) => {
  const response = await api.post('/auth/register', data);
  return response.data;
};

// Blog API
export const getBlogs = async () => {
  const response = await api.get('/blogs');
  return response.data;
};

export const getBlogBySlug = async (slug: string) => {
  const response = await api.get(`/blogs/${slug}`);
  return response.data;
};

export const getAllBlogsAdmin = async () => {
  const response = await api.get('/blogs/admin/all');
  return response.data;
};

export const createBlog = async (data: any) => {
  const response = await api.post('/blogs', data);
  return response.data;
};

export const updateBlog = async (id: string, data: any) => {
  const response = await api.put(`/blogs/${id}`, data);
  return response.data;
};

export const deleteBlog = async (id: string) => {
  const response = await api.delete(`/blogs/${id}`);
  return response.data;
};
