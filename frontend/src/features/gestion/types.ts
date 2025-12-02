// src/features/gestion/types.ts
// Re-exportar
// ... resto de tus tipos de gestión

export type UserRole = 'superadmin' | 'admin' | 'cliente';

export interface Usuario {
  id: number;
  name: string;
  email: string;
  rol: UserRole;
  createdAt: string;
}

// ========================================
// DTOs para API
// ========================================

export interface CreateUsuarioDto {
  name: string;
  email: string;
  password: string;
  rol?: UserRole; // Opcional, superadmin puede asignarlo
}

export interface UpdateRolDto {
  rol: UserRole;
}

export interface UsersFiltersState {
  search: string;
  rol?: UserRole;
}

// ========================================
// Props de Modales
// ========================================

export interface UserDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: number | null;
}

export interface CreateUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export interface EditRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: Usuario | null;
  onSuccess: () => void;
}

// ========================================
// Estadísticas
// ========================================

export interface UserStatistics {
  total: number;
  superadmins: number;
  admins: number;
  clientes: number;
}

// ========================================
// HELPERS
// ========================================

export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
};

export const getRoleBadgeColor = (rol: UserRole): string => {
  const colors = {
    superadmin: 'bg-red-100 text-red-700 border-red-200',
    admin: 'bg-purple-100 text-purple-700 border-purple-200',
    cliente: 'bg-green-100 text-green-700 border-green-200',
  };
  return colors[rol];
};

export const getRoleLabel = (rol: UserRole): string => {
  const labels = {
    superadmin: 'Superadmin',
    admin: 'Administrador',
    cliente: 'Cliente',
  };
  return labels[rol];
};

export const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: 'superadmin', label: 'Superadmin' },
  { value: 'admin', label: 'Administrador' },
  { value: 'cliente', label: 'Cliente' },
];