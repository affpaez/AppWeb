import api from '../api/axios';

interface LoginResponse {
  access_token: string;
  refresh_token: string;
  usuario: {
    id: number;
    email: string;
    rol: string;
  };
}

export const authService = {
  // Login automático como admin (para pruebas internas)
  async loginAsAdmin(): Promise<string> {
    try {
      const response = await api.post<LoginResponse>('/auth/login', {
        email: 'admin@gmail.com',
        password: 'admin123',
      });
      return response.data.access_token;
    } catch (error) {
      console.error('Error al autenticar:', error);
      throw new Error('No se pudo autenticar con el servidor');
    }
  },

  // Login con credenciales de usuario
  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const response = await api.post<LoginResponse>('/auth/login', {
        email,
        password,
      });
      return response.data;
    } catch (error: any) {
      console.error('Error al iniciar sesión:', error);
      throw new Error(error.response?.data?.message || 'Credenciales inválidas');
    }
  },

  // Registro de nuevo usuario
  async register(name: string, email: string, password: string): Promise<void> {
    try {
      await api.post('/auth/register', {
        name,
        email,
        password,
        rol: 'cliente',
      });
    } catch (error: any) {
      console.error('Error al registrar:', error);
      throw new Error(error.response?.data?.message || 'Error al crear la cuenta');
    }
  },
};
