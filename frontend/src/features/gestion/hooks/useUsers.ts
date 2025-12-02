// src/features/gestion/hooks/useUsers.ts

import { useState, useMemo, useEffect } from 'react';
import { isAxiosError } from 'axios';
import type { Usuario, UsersFiltersState, UserRole } from '../types';
import { getAllUsers} from '../api/api';

export const useUsers = () => {
  const [filters, setFilters] = useState<UsersFiltersState>({
    search: '',
  });

  const [allUsers, setAllUsers] = useState<Usuario[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Función para cargar usuarios
  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getAllUsers();
      setAllUsers(data);
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al cargar usuarios'
        : 'Error al cargar usuarios';
      
      console.error('Error cargando usuarios:', err);
      setError(message);
      setAllUsers([]); // Limpiar usuarios en caso de error
    } finally {
      setIsLoading(false);
    }
  };

  // Carga inicial
  useEffect(() => {
    fetchUsers();
  }, []);

  // Usuarios filtrados
  const filteredUsers = useMemo(() => {
    let result = [...allUsers];
    const lowerSearch = filters.search.trim().toLowerCase();

    // Filtro por búsqueda
    if (lowerSearch) {
      result = result.filter(
        user =>
          user.id.toString().includes(lowerSearch) ||
          user.name.toLowerCase().includes(lowerSearch) ||
          user.email.toLowerCase().includes(lowerSearch)
      );
    }

    // Filtro por rol
    if (filters.rol) {
      result = result.filter(user => user.rol === filters.rol);
    }

    return result;
  }, [filters, allUsers]);

  // Funciones de filtrado
  const setSearchQuery = (search: string) => {
    setFilters(prev => ({ ...prev, search }));
  };

  const setRoleFilter = (rol?: UserRole) => {
    setFilters(prev => ({ ...prev, rol }));
  };

  const clearFilters = () => {
    setFilters({ search: '' });
  };

  // Estadísticas
  const statistics = useMemo(() => {
    return {
      totalUsers: filteredUsers.length,
      superadmins: filteredUsers.filter(u => u.rol === 'superadmin').length,
      admins: filteredUsers.filter(u => u.rol === 'admin').length,
      clientes: filteredUsers.filter(u => u.rol === 'cliente').length,
    };
  }, [filteredUsers]);

  return {
    // Datos
    users: filteredUsers,
    filters,
    isLoading,
    error,
    statistics,

    // Funciones
    setSearchQuery,
    setRoleFilter,
    clearFilters,
    fetchUsers,
  };
};