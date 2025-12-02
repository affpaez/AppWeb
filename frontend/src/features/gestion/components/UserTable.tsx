// src/features/gestion/components/UsersTable.tsx

import { useState } from 'react';
import { Eye, Edit, User as UserIcon, Mail, Calendar, Shield, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Usuario } from '../types';
import { formatDate, getRoleBadgeColor, getRoleLabel } from '../types';

interface UsersTableProps {
  users: Usuario[];
  onViewDetail: (userId: number) => void;
  onEditRole: (user: Usuario) => void;
}

export const UsersTable = ({ users, onViewDetail, onEditRole }: UsersTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const totalPages = Math.ceil(users.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentUsers = users.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPrevPage = () => {
    if (currentPage > 1) goToPage(currentPage - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) goToPage(currentPage + 1);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (users.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border-2 border-gray-200 p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 mb-4">
          <Users className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-gray-900 text-xl font-bold mb-2">
          No se encontraron usuarios
        </h3>
        <p className="text-gray-500 text-sm">
          Intenta ajustar los filtros de búsqueda
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Info de paginación */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <p>
          Mostrando <span className="font-semibold text-gray-900">{startIndex + 1}</span> a{' '}
          <span className="font-semibold text-gray-900">{Math.min(endIndex, users.length)}</span> de{' '}
          <span className="font-semibold text-gray-900">{users.length}</span> usuarios
        </p>
        <p className="text-gray-500">
          Página {currentPage} de {totalPages}
        </p>
      </div>

      {/* Grid de cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {currentUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl shadow-sm border-2 border-gray-200 hover:border-gray-900 hover:shadow-md transition-all duration-300 overflow-hidden group"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-700 p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm">
                    <UserIcon className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold text-white">
                    #{user.id}
                  </span>
                </div>
                
                <span className={`text-xs px-2 py-1 rounded-full font-semibold border ${getRoleBadgeColor(user.rol)}`}>
                  {getRoleLabel(user.rol)}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white truncate">
                {user.name}
              </h3>
            </div>

            {/* Body */}
            <div className="p-3 space-y-2">
              {/* Email */}
              <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                <Mail className="w-4 h-4 text-gray-600 flex-shrink-0" />
                <p className="text-xs text-gray-700 truncate">{user.email}</p>
              </div>

              {/* Fecha de registro */}
              <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                <Calendar className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-blue-600 font-medium">Registrado</p>
                  <p className="text-xs text-blue-900 font-semibold truncate">
                    {new Date(user.createdAt).toLocaleDateString('es-MX')}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer con botones */}
            <div className="px-3 pb-3 flex gap-2">
              <button
                onClick={() => onViewDetail(user.id)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300 font-medium text-xs"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Ver</span>
              </button>
              <button
                onClick={() => onEditRole(user)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-purple-100 text-purple-900 rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-300 font-medium text-xs"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Rol</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            onClick={goToPrevPage}
            disabled={currentPage === 1}
            className="flex items-center gap-1 px-3 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-700 disabled:hover:border-gray-300 transition-all duration-200 font-medium text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <div className="flex items-center gap-1">
            {getPageNumbers().map((page, index) => {
              if (page === '...') {
                return (
                  <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-500">
                    ...
                  </span>
                );
              }

              const pageNum = page as number;
              return (
                <button
                  key={pageNum}
                  onClick={() => goToPage(pageNum)}
                  className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                    currentPage === pageNum
                      ? 'bg-gray-900 text-white shadow-md'
                      : 'border-2 border-gray-300 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1 px-3 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-700 disabled:hover:border-gray-300 transition-all duration-200 font-medium text-sm"
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};