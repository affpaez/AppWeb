// src/shared/types/user.ts
// ⭐ Tipos compartidos para usuario en toda la app

export type UserRole = 'superadmin' | 'admin' | 'cliente';

export interface User {
  id: number;
  name: string;
  email: string;
  rol: UserRole;
  createdAt?: string;
}

// Alias para compatibilidad con diferentes features
export type Usuario = User;