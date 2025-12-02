import api from '../../../api/api';
import type { Usuario, CreateUsuarioDto, UpdateRolDto } from '../types';

/**
 * Obtener todos los usuarios (solo superadmin)
 */
export const getAllUsers = async (): Promise<Usuario[]> => {
  const response = await api.get('/usuarios');
  return response.data;
};

/**
 * Obtener un usuario específico por ID (solo superadmin)
 */
export const getUserById = async (id: number): Promise<Usuario> => {
  const response = await api.get(`/usuarios/${id}`);
  return response.data;
};

/**
 * Crear usuario desde panel admin (solo superadmin)
 * USA EL ENDPOINT DE AUTH
 */
export const createUser = async (data: CreateUsuarioDto): Promise<any> => {
  const response = await api.post('/auth/register-usuario', data);
  return response.data;
};

/**
 * Actualizar rol de un usuario (solo superadmin)
 */
export const updateUserRole = async (id: number, data: UpdateRolDto): Promise<Usuario> => {
  const response = await api.patch(`/usuarios/${id}/rol`, data);
  return response.data;
};