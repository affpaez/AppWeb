// src/api/api.ts
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Variables para controlar el refresh
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve();
    }
  });
  failedQueue = [];
};

// ========================================
// INTERCEPTOR DE REQUEST
// ========================================
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ========================================
// INTERCEPTOR DE RESPONSE (con refresh token)
// ========================================
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Si el error NO es 401, rechazarlo directamente
    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Si ya intentamos renovar y falló, ir al login
    if (originalRequest._retry) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
      return Promise.reject(error);
    }

    // Si estamos en la página de login, no intentar renovar
    if (window.location.pathname.includes('/login')) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // Si ya hay una renovación en proceso, agregar a la cola
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then(() => {
          originalRequest.headers.Authorization = `Bearer ${localStorage.getItem('access_token')}`;
          return api(originalRequest);
        })
        .catch((err) => {
          return Promise.reject(err);
        });
    }

    isRefreshing = true;

    const refreshToken = localStorage.getItem('refresh_token');

    if (!refreshToken) {
      isRefreshing = false;
      localStorage.clear();
      window.location.href = '/login';
      return Promise.reject(error);
    }

    try {
      console.log('🔄 Access token expirado. Renovando...');

      // Llamar al endpoint de refresh
      const { data } = await axios.post(
        `${API_URL}/auth/refresh`,
        {},
        {
          headers: { Authorization: `Bearer ${refreshToken}` },
        }
      );

      console.log('✅ Token renovado exitosamente');

      // Guardar nuevo access_token
      localStorage.setItem('access_token', data.access_token);

      // Si devuelve nuevo refresh_token, guardarlo también
      if (data.refresh_token) {
        localStorage.setItem('refresh_token', data.refresh_token);
      }

      // Actualizar header del request original
      originalRequest.headers.Authorization = `Bearer ${data.access_token}`;

      // Procesar cola de requests pendientes
      processQueue();
      isRefreshing = false;

      // Reintentar request original
      return api(originalRequest);
    } catch (refreshError) {
      console.error('❌ Error al renovar token. Redirigiendo al login...');
      
      // Refresh token también expiró o es inválido
      processQueue(refreshError);
      isRefreshing = false;

      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }

      return Promise.reject(refreshError);
    }
  }
);

export default api;