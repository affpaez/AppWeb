import { Search, Calendar, X } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CustomDatePickerField, CustomCalendar } from '../../../shared/components/CustomDatePicker/CustomDatePicker';
import type { SalesFiltersState } from '../types';

interface SalesFiltersProps {
  filters: SalesFiltersState;
  onSearchChange: (search: string) => void;
  onDateRangeChange: (startDate?: string, endDate?: string) => void;
  onClearFilters: () => void;
}

export const SalesFilters = ({
  filters,
  onSearchChange,
  onDateRangeChange,
  onClearFilters,
}: SalesFiltersProps) => {
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);

  const hasActiveFilters = 
    filters.search || 
    filters.startDate || 
    filters.endDate;

  const handleSelectStartDate = (date: string) => {
    onDateRangeChange(date, filters.endDate);
    // Si la fecha de inicio es mayor que la de fin, ajustar la fecha de fin
    if (filters.endDate && date > filters.endDate) {
      onDateRangeChange(date, date);
    }
    setShowStartCalendar(false);
  };

  const handleSelectEndDate = (date: string) => {
    onDateRangeChange(filters.startDate, date);
    setShowEndCalendar(false);
  };

  // Fecha por defecto si no hay ninguna seleccionada
  const today = new Date().toISOString().split('T')[0];
  const defaultStartDate = filters.startDate || today;
  const defaultEndDate = filters.endDate || today;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-4">
      {/* Barra de búsqueda */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por ID de venta, usuario o email..."
            value={filters.search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
          />
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-2 px-4 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200 border border-gray-300"
          >
            <X className="w-4 h-4" />
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Filtros de fecha con calendario personalizado */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Fecha inicio */}
        <div className="relative flex-1">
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
        <div className="relative flex-1">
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
    </div>
  );
};