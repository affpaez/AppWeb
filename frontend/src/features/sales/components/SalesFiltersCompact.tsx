// src/features/sales/components/SalesFiltersCompact.tsx
import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CustomDatePickerField, CustomCalendar } from '../../../shared/components/CustomDatePicker/CustomDatePicker';
import type { SalesFiltersState } from '../types';

interface SalesFiltersCompactProps {
  filters: SalesFiltersState;
  onSearchChange: (search: string) => void;
  onDateRangeChange: (startDate?: string, endDate?: string) => void;
  onClearFilters: () => void;
}

export const SalesFiltersCompact = ({
  filters,
  onSearchChange,
  onDateRangeChange,
  onClearFilters,
}: SalesFiltersCompactProps) => {
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);

  const hasActiveFilters = 
    filters.search || 
    filters.startDate || 
    filters.endDate;

  const handleSelectStartDate = (date: string) => {
    onDateRangeChange(date, filters.endDate);
    if (filters.endDate && date > filters.endDate) {
      onDateRangeChange(date, date);
    }
    setShowStartCalendar(false);
  };

  const handleSelectEndDate = (date: string) => {
    onDateRangeChange(filters.startDate, date);
    setShowEndCalendar(false);
  };

  const today = new Date().toISOString().split('T')[0];
  const defaultStartDate = filters.startDate || today;
  const defaultEndDate = filters.endDate || today;

  return (
    <div className="space-y-3">
      {/* Búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Buscar por ID, usuario..."
          value={filters.search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
        />
      </div>

      {/* Fechas en grid horizontal */}
      <div className="grid grid-cols-2 gap-2">
        {/* Fecha inicio */}
        <div className="relative">
          <CustomDatePickerField
            label="Fecha inicio"
            value={defaultStartDate}
            onClick={() => {
              setShowStartCalendar(!showStartCalendar);
              setShowEndCalendar(false);
            }}
            color="black"
          />

          <AnimatePresence>
            {showStartCalendar && (
              <CustomCalendar
                onSelectDate={handleSelectStartDate}
                selectedDates={{ 
                  start: filters.startDate || null, 
                  end: filters.endDate || null 
                }}
                isSelectingEnd={false}
                onClose={() => setShowStartCalendar(false)}
                color="black"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Fecha fin */}
        <div className="relative">
          <CustomDatePickerField
            label="Fecha fin"
            value={defaultEndDate}
            onClick={() => {
              setShowEndCalendar(!showEndCalendar);
              setShowStartCalendar(false);
            }}
            color="black"
          />

          <AnimatePresence>
            {showEndCalendar && (
              <CustomCalendar
                onSelectDate={handleSelectEndDate}
                selectedDates={{ 
                  start: filters.startDate || null, 
                  end: filters.endDate || null 
                }}
                isSelectingEnd={true}
                onClose={() => setShowEndCalendar(false)}
                color="black"
              />
            )}
          </AnimatePresence>
        </div>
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