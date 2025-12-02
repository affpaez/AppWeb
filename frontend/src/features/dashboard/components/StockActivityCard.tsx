import { AlertTriangle, AlertCircle, Package, Clock } from 'lucide-react';
import { getRelativeTime } from '../../../shared/utils/utils';
import type { ActividadStock } from '../types/types';

interface StockActivityCardProps {
  stock: ActividadStock;
}

export const StockActivityCard = ({ stock }: StockActivityCardProps) => {
  // ⭐ Usar el tipo que ya viene del hook (calculado con los umbrales correctos)
  const stockType = stock.tipo || 'normal';

  const getConfig = () => {
    switch (stockType) {
      case 'critico':
        return {
          icon: AlertTriangle,
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          borderHover: 'hover:border-red-400',
          badgeBg: 'bg-red-100',
          badgeText: 'text-red-700',
          label: 'CRÍTICO',
          stockColor: 'text-red-600',
          titulo: 'Stock Crítico', // 🔥 Título dinámico
        };
      case 'bajo':
        return {
          icon: AlertCircle,
          iconBg: 'bg-orange-100',
          iconColor: 'text-orange-600',
          borderHover: 'hover:border-orange-400',
          badgeBg: 'bg-orange-100',
          badgeText: 'text-orange-700',
          label: 'BAJO',
          stockColor: 'text-orange-600',
          titulo: 'Stock Bajo', // 🔥 Título dinámico
        };
      default: // 'normal' o 'ok'
        return {
          icon: Package,
          iconBg: 'bg-green-100',
          iconColor: 'text-green-600',
          borderHover: 'hover:border-green-400',
          badgeBg: 'bg-green-100',
          badgeText: 'text-green-700',
          label: 'NORMAL',
          stockColor: 'text-green-600',
          titulo: 'Stock Normal', // 🔥 Título dinámico
        };
    }
  };

  const config = getConfig();
  const Icon = config.icon;
  
  return (
    <div className={`group bg-white rounded-xl border-2 border-gray-200 p-4 ${config.borderHover} hover:shadow-md transition-all duration-200 cursor-pointer`}>
      <div className="flex items-start gap-3">
        {/* Icono */}
        <div className={`p-2 rounded-lg ${config.iconBg} flex-shrink-0`}>
          <Icon className={`w-5 h-5 ${config.iconColor}`} />
        </div>
        
        {/* Contenido */}
        <div className="flex-1 min-w-0">
          {/* Título dinámico y Tiempo */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-sm text-gray-900 line-clamp-1">
              {config.titulo}
            </h3>
            <div className="flex items-center gap-1 text-gray-500 flex-shrink-0">
              <Clock className="w-3 h-3" />
              <span className="text-xs font-medium whitespace-nowrap">
                {getRelativeTime(stock.fecha)}
              </span>
            </div>
          </div>
          
          {/* Descripción - usa el título del producto del backend */}
          <p className="text-xs text-gray-600 mb-3">
            {stock.titulo} - {stock.descripcion}
          </p>
          
          {/* Footer */}
          <div className="flex items-center justify-between">
            {/* Badge de urgencia */}
            <div className={`px-2.5 py-1 rounded-lg ${config.badgeBg}`}>
              <span className={`text-xs font-bold ${config.badgeText}`}>
                {config.label}
              </span>
            </div>
            
            {/* Stock */}
            <div className="text-right">
              <div className={`text-xl font-black ${config.stockColor} leading-none`}>
                {stock.stock}
              </div>
              <div className="text-xs text-gray-500 font-medium">
                {stock.stock === 1 ? 'unidad' : 'unidades'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};