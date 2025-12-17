const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Auth API calls
export const authAPI = {
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  },

  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  }
};

// Podcast API calls
export const podcastAPI = {
  getAll: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/podcasts?${query}`);
    return response.json();
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/podcasts/${id}`);
    return response.json();
  }
};

// User API calls
export const userAPI = {
  getFavorites: async (token) => {
    const response = await fetch(`${API_BASE_URL}/users/favorites`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return response.json();
  },

  addFavorite: async (podcastId, token) => {
    const response = await fetch(`${API_BASE_URL}/users/favorites/${podcastId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return response.json();
  },

  removeFavorite: async (podcastId, token) => {
    const response = await fetch(`${API_BASE_URL}/users/favorites/${podcastId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return response.json();
  }
};