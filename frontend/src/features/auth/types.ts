// src/features/auth/types.ts
import type { User, UserRole } from '../../shared/types/user';

export interface LoginFormData {
  email: string;
  password: string;
  remember?: boolean;
}

export interface LoginFormErrors {
  email?: string;
  password?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// Re-exportar para no romper código existente
export type { User, UserRole };