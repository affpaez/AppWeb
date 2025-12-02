// src/features/auth/hooks/useRegister.ts

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import api from '../../../api/api';
import { isValidEmail } from '../../../shared/utils/utils';

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

interface RegisterFormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

export const useRegister = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  /**
   * Valida el formulario de registro
   */
  const validateRegisterForm = (data: RegisterFormData): boolean => {
    const newErrors: RegisterFormErrors = {};

    // Validar nombre
    if (!data.name) {
      newErrors.name = 'El nombre es requerido';
    } else if (data.name.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    } else if (data.name.length > 100) {
      newErrors.name = 'El nombre no puede exceder 100 caracteres';
    }

    // Validar email
    if (!data.email) {
      newErrors.email = 'El email es requerido';
    } else if (!isValidEmail(data.email)) {
      newErrors.email = 'Email inválido';
    }

    // Validar contraseña
    if (!data.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (data.password.length < 8) {
      newErrors.password = 'La contraseña debe tener al menos 8 caracteres';
    } else {
      // Validar fortaleza de contraseña
      const hasUpperCase = /[A-Z]/.test(data.password);
      const hasLowerCase = /[a-z]/.test(data.password);
      const hasNumber = /[0-9]/.test(data.password);

      if (!hasUpperCase || !hasLowerCase || !hasNumber) {
        newErrors.password = 'La contraseña debe contener: 1 mayúscula, 1 minúscula y 1 número';
      }
    }

    // Validar confirmación de contraseña (si existe)
    if (data.confirmPassword !== undefined) {
      if (!data.confirmPassword) {
        newErrors.confirmPassword = 'Confirma tu contraseña';
      } else if (data.password !== data.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Maneja el registro de un nuevo usuario (cliente)
   */
  const handleRegister = async (data: RegisterFormData) => {
    if (!validateRegisterForm(data)) {
      return;
    }

    setIsLoading(true);
    setErrors({});
    setSuccessMessage(null);

    try {
      const response = await api.post('/auth/register', {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      setSuccessMessage(response.data.message || 'Usuario registrado exitosamente');
      
      // Redirigir al login después de 2 segundos
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || 'Error al registrar usuario';
        setErrors({ general: message });
      } else {
        setErrors({ general: 'Error inesperado' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Maneja el registro de un nuevo admin (solo para admins)
   */
  const handleRegisterAdmin = async (data: RegisterFormData) => {
    if (!validateRegisterForm(data)) {
      return;
    }

    setIsLoading(true);
    setErrors({});
    setSuccessMessage(null);

    try {
      const response = await api.post('/auth/register-admin', {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      setSuccessMessage(response.data.message || 'Administrador creado exitosamente');
      
      // Limpiar formulario
      return true;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || 'Error al crear administrador';
        setErrors({ general: message });
      } else {
        setErrors({ general: 'Error inesperado' });
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    errors,
    successMessage,
    handleRegister,
    handleRegisterAdmin,
    validateRegisterForm,
  };
};