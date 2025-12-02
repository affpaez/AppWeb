// src/features/reports/components/DateRangeSelector.tsx
import { useState } from 'react';
import { Search } from 'lucide-react';
import { CalendarLoader } from '../../../shared/components/CalendarLoader/CalendarLoader';
import { CustomDatePickerField, CustomCalendar } from '../../../shared/components/CustomDatePicker/CustomDatePicker';
import { AnimatePresence } from 'framer-motion';
import type { DateRange } from '../types';

interface DateRangeSelectorProps {
  onSearch: (dateRange: DateRange) => void;
  isLoading?: boolean;
}

export const DateRangeSelector = ({ onSearch, isLoading }: DateRangeSelectorProps) => {
  // Obtener fecha de hoy y hace 7 días como defaults
  const today = new Date().toISOString().split('T')[0];
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [fechaInicio, setFechaInicio] = useState(sevenDaysAgo);
  const [fechaFin, setFechaFin] = useState(today);
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);

  const handleSearch = () => {
    if (fechaInicio && fechaFin) {
      onSearch({ fechaInicio, fechaFin });
    }
  };

  const handleSelectStartDate = (date: string) => {
    setFechaInicio(date);
    if (date > fechaFin) {
      setFechaFin(date);
    }
    setShowStartCalendar(false);
  };

  const handleSelectEndDate = (date: string) => {
    setFechaFin(date);
    setShowEndCalendar(false);
  };

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm p-3 sm:p-4">
      <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-end gap-3">
        {/* Fecha Inicio con Calendario Personalizado */}
        <div className="relative flex-1 min-w-[200px]">
          <CustomDatePickerField
            label="Fecha Inicio"
            value={fechaInicio}
            onClick={() => {
              setShowStartCalendar(!showStartCalendar);
              setShowEndCalendar(false);
            }}
            disabled={isLoading}
            color="black"
          />

          <AnimatePresence>
            {showStartCalendar && (
              <CustomCalendar
                onSelectDate={handleSelectStartDate}
                selectedDates={{ start: fechaInicio, end: fechaFin }}
                isSelectingEnd={false}
                onClose={() => setShowStartCalendar(false)}
                color="black"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Fecha Fin con Calendario Personalizado */}
        <div className="relative flex-1 min-w-[200px]">
          <CustomDatePickerField
            label="Fecha Fin"
            value={fechaFin}
            onClick={() => {
              setShowEndCalendar(!showEndCalendar);
              setShowStartCalendar(false);
            }}
            disabled={isLoading}
            color="black"
          />

          <AnimatePresence>
            {showEndCalendar && (
              <CustomCalendar
                onSelectDate={handleSelectEndDate}
                selectedDates={{ start: fechaInicio, end: fechaFin }}
                isSelectingEnd={true}
                onClose={() => setShowEndCalendar(false)}
                color="black"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Botón Buscar */}
        <button
          onClick={handleSearch}
          disabled={isLoading || !fechaInicio || !fechaFin}
          className="w-full sm:w-auto px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 font-medium text-sm shadow-md hover:shadow-lg"
        >
          <Search size={16} strokeWidth={2.5} />
          {isLoading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>

      {/* Mostrar CalendarLoader cuando está buscando */}
      {isLoading && (
        <div className="mt-4 pt-4 border-t-2 border-gray-100">
          <CalendarLoader color="indigo" text="Consultando datos..." />
        </div>
      )}
    </div>
  );
};