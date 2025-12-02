// src/features/gestion/components/UsersFilters.tsx

import { Search, X } from 'lucide-react';
import type { UsersFiltersState, UserRole } from '../types';
import { ROLE_OPTIONS } from '../types';

interface UsersFiltersProps {
  filters: UsersFiltersState;
  onSearchChange: (search: string) => void;
  onRoleChange: (rol?: UserRole) => void;
  onClearFilters: () => void;
}

export const UsersFilters = ({
  filters,
  onSearchChange,
  onRoleChange,
  onClearFilters,
}: UsersFiltersProps) => {
  const hasActiveFilters = filters.search || filters.rol;

  return (
    <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-4 space-y-3">
      {/* Búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Buscar por nombre, email o ID..."
          value={filters.search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
        />
      </div>

      {/* Filtro por rol */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onRoleChange(undefined)}
          className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            !filters.rol
              ? 'bg-gray-900 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Todos
        </button>
        {ROLE_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onRoleChange(option.value)}
            className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
              filters.rol === option.value
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Botón limpiar filtros */}
      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 border-2 border-gray-300 font-medium"
        >
          <X className="w-4 h-4" />
          Limpiar filtros
        </button>
      )}
    </div>
  );
};