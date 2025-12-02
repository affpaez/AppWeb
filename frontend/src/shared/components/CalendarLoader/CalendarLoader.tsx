// src/shared/components/CalendarLoader/CalendarLoader.tsx
import { Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface CalendarLoaderProps {
  color?: 'blue' | 'green' | 'emerald' | 'purple' | 'indigo' | 'gray';
  text?: string;
}

export const CalendarLoader: React.FC<CalendarLoaderProps> = ({ 
  color = 'blue',
  text = 'Seleccionando fechas...'
}) => {
  const colorStyles = {
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      header: 'bg-blue-500',
      selectedStart: 'bg-blue-500',
      selectedEnd: 'bg-blue-400',
      range: 'bg-blue-100',
      text: 'text-blue-700',
      dot: 'bg-blue-600'
    },
    green: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      header: 'bg-green-500',
      selectedStart: 'bg-green-500',
      selectedEnd: 'bg-green-400',
      range: 'bg-green-100',
      text: 'text-green-700',
      dot: 'bg-green-600'
    },
    emerald: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      header: 'bg-emerald-500',
      selectedStart: 'bg-emerald-500',
      selectedEnd: 'bg-emerald-400',
      range: 'bg-emerald-100',
      text: 'text-emerald-700',
      dot: 'bg-emerald-600'
    },
    purple: {
      bg: 'bg-purple-50',
      border: 'border-purple-200',
      header: 'bg-purple-500',
      selectedStart: 'bg-purple-500',
      selectedEnd: 'bg-purple-400',
      range: 'bg-purple-100',
      text: 'text-purple-700',
      dot: 'bg-purple-600'
    },
    indigo: {
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      header: 'bg-indigo-500',
      selectedStart: 'bg-indigo-500',
      selectedEnd: 'bg-indigo-400',
      range: 'bg-indigo-100',
      text: 'text-indigo-700',
      dot: 'bg-indigo-600'
    },
    gray: {
      bg: 'bg-gray-50',
      border: 'border-gray-200',
      header: 'bg-gray-500',
      selectedStart: 'bg-gray-600',
      selectedEnd: 'bg-gray-500',
      range: 'bg-gray-100',
      text: 'text-gray-700',
      dot: 'bg-gray-600'
    }
  };

  const styles = colorStyles[color];

  // Genera días del calendario (simplificado, 4 semanas)
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const weekDays = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

  return (
    <div className="flex flex-col items-center justify-center py-8 gap-4">
      {/* Mini calendario */}
      <div className={`${styles.bg} border-2 ${styles.border} rounded-xl p-4 shadow-lg`}>
        {/* Header con ícono y mes */}
        <div className={`${styles.header} rounded-lg px-3 py-2 mb-3 flex items-center justify-center gap-2`}>
          <Calendar size={16} className="text-white" strokeWidth={2.5} />
          <span className="text-white text-sm font-bold">Noviembre 2025</span>
        </div>

        {/* Días de la semana */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div key={day} className="text-xs font-medium text-gray-500 text-center">
              {day}
            </div>
          ))}
        </div>

        {/* Grid de días con animación de selección */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => {
            // Animación de selección de rango: día 10 al 15
            const isStartDate = day === 10;
            const isEndDate = day === 15;
            const isInRange = day > 10 && day < 15;
            
            let cellClass = 'text-gray-700 bg-white';
            
            if (isStartDate) {
              cellClass = `${styles.selectedStart} text-white font-bold`;
            } else if (isEndDate) {
              cellClass = `${styles.selectedEnd} text-white font-bold`;
            } else if (isInRange) {
              cellClass = `${styles.range} text-gray-900 font-medium`;
            }

            return (
              <motion.div
                key={day}
                className={`
                  w-7 h-7 flex items-center justify-center rounded-md text-xs
                  ${cellClass} transition-all
                `}
                initial={{ scale: 1, opacity: 1 }}
                animate={
                  isStartDate
                    ? {
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 1, 1]
                      }
                    : isEndDate
                    ? {
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 1, 1]
                      }
                    : isInRange
                    ? {
                        opacity: [0, 1, 1]
                      }
                    : {}
                }
                transition={{
                  duration: isStartDate ? 0.8 : isEndDate ? 0.8 : 0.5,
                  delay: isStartDate ? 0.5 : isEndDate ? 2.0 : isInRange ? 1.0 + (day - 10) * 0.15 : 0,
                  repeat: Infinity,
                  repeatDelay: 2.5
                }}
              >
                {day}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Indicador de carga con puntos */}
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full ${styles.dot}`}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Texto */}
      <p className={`text-sm font-medium ${styles.text}`}>
        {text}
      </p>
    </div>
  );
};