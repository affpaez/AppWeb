// src/hooks/useNavigation.ts
import { useLocation } from 'react-router-dom';
import { useMemo } from 'react';
import { MENU_ITEMS } from '../constants/navigation';
import { useAuth } from '../../features/auth/hooks/useAuth';

export const useNavigation = () => {
  const location = useLocation();
  const { user, handleLogout } = useAuth();

  // Filtrar menu items según el rol del usuario
  const menuItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      // La opción de usuarios solo para superadmin
      if (item.path === '/gestion-usuarios') {
        return user?.rol === 'superadmin';
      }
      // Resto de opciones disponibles para todos
      return true;
    });
  }, [user?.rol]);

  const isActive = (path: string) => location.pathname === path;

  return {
    menuItems,
    isActive,
    handleLogout,
  };
};