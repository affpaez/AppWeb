import { useEffect, useState } from 'react';
import { X, User, Mail, Calendar, Shield, Loader2 } from 'lucide-react';
import { isAxiosError } from 'axios';
import type { Usuario, UserDetailModalProps } from '../types';
import { formatDate, getRoleBadgeColor, getRoleLabel } from '../types';
import { getUserById } from '../api/api';

export const UserDetailModal = ({ isOpen, onClose, userId }: UserDetailModalProps) => {
  const [user, setUser] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && userId) {
      fetchUserDetail();
    }
  }, [isOpen, userId]);

  const fetchUserDetail = async () => {
    if (!userId) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const data = await getUserById(userId);
      setUser(data);
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al cargar el usuario'
        : 'Error al cargar el usuario';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-gray-200">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
            <h2 className="text-xl font-bold text-gray-900">
              Detalle de Usuario
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 bg-white">
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-gray-900 animate-spin" />
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {user && !isLoading && !error && (
              <div className="space-y-6">
                {/* Información principal */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl flex items-center justify-center">
                      <User className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {user.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <p className="text-gray-600">{user.email}</p>
                    </div>
                  </div>
                </div>

                {/* Información en cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Rol */}
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-2 text-gray-900 mb-2">
                      <Shield className="w-4 h-4" />
                      <span className="text-sm font-medium">Rol</span>
                    </div>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${getRoleBadgeColor(user.rol)}`}>
                      {getRoleLabel(user.rol)}
                    </span>
                  </div>

                  {/* ID */}
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-2 text-gray-900 mb-2">
                      <User className="w-4 h-4" />
                      <span className="text-sm font-medium">ID de Usuario</span>
                    </div>
                    <p className="text-gray-900 font-semibold">#{user.id}</p>
                  </div>

                  {/* Fecha de creación */}
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 md:col-span-2">
                    <div className="flex items-center gap-2 text-gray-900 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">Fecha de registro</span>
                    </div>
                    <p className="text-gray-900 font-semibold">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-4 flex justify-end rounded-b-2xl bg-white">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-all duration-200 font-medium"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};