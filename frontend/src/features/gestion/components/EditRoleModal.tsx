import { useState, useEffect } from 'react';
import { X, Shield, AlertCircle } from 'lucide-react';
import { isAxiosError } from 'axios';
import type { EditRoleModalProps, UserRole } from '../types';
import { ROLE_OPTIONS, getRoleLabel } from '../types';
import { updateUserRole } from '../api/api';

export const EditRoleModal = ({ isOpen, onClose, user, onSuccess }: EditRoleModalProps) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('cliente');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setSelectedRole(user.rol);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    if (selectedRole === user.rol) {
      setError('Debes seleccionar un rol diferente');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await updateUserRole(user.id, { rol: selectedRole });
      onSuccess();
      onClose();
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al actualizar el rol'
        : 'Error al actualizar el rol';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setError(null);
      onClose();
    }
  };

  // Descripciones de roles
  const getRoleDescription = (role: UserRole): string => {
    const descriptions = {
      superadmin: 'Control total del sistema + gestión de usuarios',
      admin: 'Acceso al inventario y ventas',
      cliente: 'Solo acceso a la tienda',
    };
    return descriptions[role];
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full border border-gray-200">
          {/* Header */}
          <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-900 rounded-xl">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Cambiar Rol
                </h2>
                <p className="text-sm text-gray-600">
                  {user.name}
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              disabled={isSubmitting}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all duration-200 disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Rol actual */}
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Rol actual</p>
              <p className="text-base font-bold text-gray-900">
                {getRoleLabel(user.rol)}
              </p>
            </div>

            {/* Seleccionar nuevo rol */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Nuevo rol
              </label>
              <div className="space-y-2">
                {ROLE_OPTIONS.map(option => (
                  <label
                    key={option.value}
                    className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      selectedRole === option.value
                        ? 'border-gray-900 bg-gray-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={option.value}
                      checked={selectedRole === option.value}
                      onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                      className="w-5 h-5 text-gray-900 focus:ring-gray-900"
                      disabled={isSubmitting}
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{option.label}</p>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {getRoleDescription(option.value)}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-200 font-medium disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSubmitting || selectedRole === user.rol}
                className="flex-1 px-4 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 font-medium disabled:opacity-50"
              >
                {isSubmitting ? 'Guardando...' : 'Cambiar Rol'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};