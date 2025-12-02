// src/shared/components/DatePicker/CustomDatePicker.tsx
import { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CustomCalendarProps {
  onSelectDate: (date: string) => void;
  selectedDates: { start: string | null; end: string | null };
  isSelectingEnd: boolean;
  onClose: () => void;
  color?: 'indigo' | 'blue' | 'emerald' | 'purple' | 'black';
}

interface CustomDatePickerFieldProps {
  label: string;
  value: string;
  onClick: () => void;
  disabled?: boolean;
  color?: 'indigo' | 'blue' | 'emerald' | 'purple' | 'black';
}

// Estilos de color
const getColorStyles = (color: 'indigo' | 'blue' | 'emerald' | 'purple' | 'black') => {
  const styles = {
    indigo: {
      border: 'border-indigo-200',
      borderHover: 'hover:border-indigo-400',
      bg: 'bg-gradient-to-r from-indigo-50 to-blue-50',
      calendarBorder: 'border-indigo-200',
      headerBorder: 'border-indigo-100',
      btnHover: 'hover:bg-indigo-50',
      icon: 'text-indigo-600',
      selected: 'bg-indigo-600 hover:bg-indigo-700',
      range: 'bg-indigo-100 text-indigo-900 hover:bg-indigo-200',
      footerBorder: 'border-indigo-100'
    },
    blue: {
      border: 'border-blue-200',
      borderHover: 'hover:border-blue-400',
      bg: 'bg-gradient-to-r from-blue-50 to-cyan-50',
      calendarBorder: 'border-blue-200',
      headerBorder: 'border-blue-100',
      btnHover: 'hover:bg-blue-50',
      icon: 'text-blue-600',
      selected: 'bg-blue-600 hover:bg-blue-700',
      range: 'bg-blue-100 text-blue-900 hover:bg-blue-200',
      footerBorder: 'border-blue-100'
    },
    emerald: {
      border: 'border-emerald-200',
      borderHover: 'hover:border-emerald-400',
      bg: 'bg-gradient-to-r from-emerald-50 to-teal-50',
      calendarBorder: 'border-emerald-200',
      headerBorder: 'border-emerald-100',
      btnHover: 'hover:bg-emerald-50',
      icon: 'text-emerald-600',
      selected: 'bg-emerald-600 hover:bg-emerald-700',
      range: 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200',
      footerBorder: 'border-emerald-100'
    },
    purple: {
      border: 'border-purple-200',
      borderHover: 'hover:border-purple-400',
      bg: 'bg-gradient-to-r from-purple-50 to-pink-50',
      calendarBorder: 'border-purple-200',
      headerBorder: 'border-purple-100',
      btnHover: 'hover:bg-purple-50',
      icon: 'text-purple-600',
      selected: 'bg-purple-600 hover:bg-purple-700',
      range: 'bg-purple-100 text-purple-900 hover:bg-purple-200',
      footerBorder: 'border-purple-100'
    },
    black: {
      border: 'border-gray-300',
      borderHover: 'hover:border-gray-500',
      bg: 'bg-gradient-to-r from-gray-50 to-slate-50',
      calendarBorder: 'border-gray-300',
      headerBorder: 'border-gray-200',
      btnHover: 'hover:bg-gray-100',
      icon: 'text-gray-800',
      selected: 'bg-gray-900 hover:bg-black',
      range: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
      footerBorder: 'border-gray-200'
    }
  };

  return styles[color];
};

// Calendario personalizado
const CustomCalendar = ({ 
  onSelectDate, 
  selectedDates,
  isSelectingEnd,
  onClose,
  color = 'indigo'
}: CustomCalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const calendarRef = useRef<HTMLDivElement>(null);
  const colorStyles = getColorStyles(color);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth);

  const formatDateString = (day: number) => {
    const date = new Date(year, month, day);
    return date.toISOString().split('T')[0];
  };

  const isDateInRange = (day: number) => {
    if (!selectedDates.start || !selectedDates.end) return false;
    const dateStr = formatDateString(day);
    return dateStr >= selectedDates.start && dateStr <= selectedDates.end;
  };

  const isStartDate = (day: number) => {
    return formatDateString(day) === selectedDates.start;
  };

  const isEndDate = (day: number) => {
    return formatDateString(day) === selectedDates.end;
  };

  // Validar si una fecha está deshabilitada
  const isDateDisabled = (day: number) => {
    const dateStr = formatDateString(day);
    const today = new Date().toISOString().split('T')[0];
    
    // Deshabilitar fechas futuras
    if (dateStr > today) return true;
    
    // Si estamos seleccionando la fecha de fin
    if (isSelectingEnd && selectedDates.start) {
      // Deshabilitar fechas anteriores a la fecha de inicio
      return dateStr < selectedDates.start;
    }
    
    return false;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1));
  };

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const weekDays = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

  // Generar array de días incluyendo espacios en blanco
  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <motion.div
      ref={calendarRef}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`absolute top-full left-0 mt-2 bg-white rounded-lg border-2 ${colorStyles.calendarBorder} shadow-xl p-3 z-50 w-[280px]`}
    >
      {/* Header con navegación */}
      <div className={`flex items-center justify-between mb-3 pb-2 border-b ${colorStyles.headerBorder}`}>
        <button
          onClick={handlePrevMonth}
          className={`p-1.5 ${colorStyles.btnHover} rounded-md transition-colors`}
        >
          <ChevronLeft size={18} className={colorStyles.icon} />
        </button>
        
        <div className="flex items-center gap-1.5">
          <Calendar size={15} className={colorStyles.icon} />
          <h3 className="text-xs font-bold text-gray-900">
            {monthNames[month]} {year}
          </h3>
        </div>

        <button
          onClick={handleNextMonth}
          className={`p-1.5 ${colorStyles.btnHover} rounded-md transition-colors`}
        >
          <ChevronRight size={18} className={colorStyles.icon} />
        </button>
      </div>

      {/* Días de la semana */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-[10px] font-semibold text-gray-500 text-center py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Grid de días */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="w-9 h-9" />;
          }

          const dateStr = formatDateString(day);
          const isToday = dateStr === today;
          const inRange = isDateInRange(day);
          const isStart = isStartDate(day);
          const isEnd = isEndDate(day);
          const isDisabled = isDateDisabled(day);

          let cellClass = 'w-9 h-9 flex items-center justify-center text-xs rounded-md transition-all cursor-pointer';
          
          if (isDisabled) {
            cellClass += ' text-gray-300 cursor-not-allowed';
          } else if (isStart || isEnd) {
            cellClass += ` ${colorStyles.selected} text-white font-bold shadow-sm`;
          } else if (inRange) {
            cellClass += ` ${colorStyles.range} font-medium`;
          } else if (isToday) {
            cellClass += ' bg-blue-50 text-blue-700 font-medium border border-blue-300 hover:bg-blue-100';
          } else {
            cellClass += ' text-gray-700 hover:bg-gray-100';
          }

          return (
            <button
              key={day}
              onClick={() => !isDisabled && onSelectDate(dateStr)}
              disabled={isDisabled}
              className={cellClass}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Footer con indicador */}
      <div className={`mt-2 pt-2 border-t ${colorStyles.footerBorder} text-center`}>
        <p className="text-[10px] text-gray-600">
          {!selectedDates.start && 'Selecciona fecha inicio'}
          {selectedDates.start && !selectedDates.end && isSelectingEnd && 'Selecciona fecha fin (igual o posterior)'}
          {selectedDates.start && !selectedDates.end && !isSelectingEnd && 'Ahora selecciona fecha fin'}
          {selectedDates.start && selectedDates.end && 'Rango seleccionado ✓'}
        </p>
      </div>
    </motion.div>
  );
};

// Campo de fecha
export const CustomDatePickerField = ({ 
  label, 
  value, 
  onClick, 
  disabled = false,
  color = 'indigo'
}: CustomDatePickerFieldProps) => {
  const colorStyles = getColorStyles(color);

  const formatDisplayDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="flex-1 min-w-[160px] relative">
      <label className="block text-xs font-medium text-gray-600 mb-1 uppercase tracking-wide">
        {label}
      </label>
      <button
        onClick={onClick}
        disabled={disabled}
        className={`w-full px-3 py-2 text-left border-2 ${colorStyles.border} ${colorStyles.borderHover} rounded-lg focus:outline-none focus:ring-2 focus:ring-${color}-500/20 transition-all ${colorStyles.bg} disabled:opacity-50`}
      >
        <div className="flex items-center gap-2">
          <Calendar size={16} className={colorStyles.icon} />
          <span className="text-sm font-medium text-gray-900">
            {formatDisplayDate(value)}
          </span>
        </div>
      </button>
    </div>
  );
};

// Export del calendario para uso externo
export { CustomCalendar };