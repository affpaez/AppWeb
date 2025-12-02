// src/features/auth/hooks/useAuth.ts
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { LoginFormData, LoginFormErrors } from '../types';
import { isValidEmail } from '../../../shared/utils/utils';
import axios from 'axios';
import api from '../../../api/api';
import { setSupabaseAuth } from '../../../api/supabaseClient';

// ⭐ Importar UserRole desde gestión para tener todos los roles
import type { UserRole } from '../../gestion/types';

interface User {
  id: number;
  nombre: string;
  email: string;
  rol: UserRole;  // ⭐ Cambiado de 'admin' | 'cliente' a UserRole
}

export const useAuth = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  /**
   * Obtiene el perfil completo del usuario desde el backend
   */
  const fetchUserProfile = async (): Promise<User | null> => {
    try {
      const response = await api.get('/auth/profile');

      const userData: User = {
        id: response.data.id,
        nombre: response.data.name || response.data.email.split('@')[0],
        email: response.data.email,
        rol: response.data.rol,
      };

      setUser(userData);
      return userData;
    } catch (error) {
      console.error('Error al cargar perfil:', error);
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      setUser(null);
      return null;
    }
  };

  /**
   * Carga el usuario al iniciar la app
   */
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('access_token');

      if (token) {
        setSupabaseAuth(token);
        await fetchUserProfile();
      }

      setIsInitializing(false);
    };

    loadUser();
  }, []);

  /**
   * Valida el formulario de login
   */
  const validateLoginForm = (data: LoginFormData): boolean => {
    const newErrors: LoginFormErrors = {};

    if (!data.email) {
      newErrors.email = 'El email es requerido';
    } else if (!isValidEmail(data.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!data.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (data.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Maneja el login
   */
  const handleLogin = async (data: LoginFormData) => {
    if (!validateLoginForm(data)) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      // Login devuelve: { access_token, refresh_token, usuario: { id, email, rol } }
      const response = await api.post('/auth/login', {
        email: data.email,
        password: data.password,
      });

      const { access_token, refresh_token, usuario } = response.data;

      // Guardar ambos tokens
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      setSupabaseAuth(access_token);
      
      // Cargar perfil completo del usuario
      await fetchUserProfile();

      console.log('✅ Login exitoso. Tokens guardados.');
      navigate('/dashboard');
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || 'Credenciales inválidas';
        setErrors({ email: message });
      } else {
        setErrors({ email: 'Error inesperado' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Maneja el logout
   */
  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
    navigate('/login');
  };

  /**
   * Verifica si el usuario está autenticado
   */
  const isAuthenticated = (): boolean => {
    return !!localStorage.getItem('access_token');
  };

  return {
    user,
    isLoading,
    isInitializing,
    errors,
    handleLogin,
    handleLogout,
    isAuthenticated,
    fetchUserProfile,
  };
};