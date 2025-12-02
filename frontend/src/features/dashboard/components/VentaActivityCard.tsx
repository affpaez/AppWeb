import { ShoppingCart, DollarSign, User, Clock } from 'lucide-react';
import { getRelativeTime, formatCurrency } from '../../../shared/utils/utils';
import type { ActividadVenta } from '../types/types';

interface VentaActivityCardProps {
  venta: ActividadVenta;
}

export const VentaActivityCard = ({ venta }: VentaActivityCardProps) => {
  return (
    <div className="group bg-white rounded-xl border-2 border-gray-200 p-4 hover:border-green-400 hover:shadow-md transition-all duration-200 cursor-pointer">
      <div className="flex items-start gap-3">
        {/* Icono */}
        <div className="p-2 rounded-lg bg-green-100 group-hover:bg-green-200 transition-colors flex-shrink-0">
          <ShoppingCart className="w-5 h-5 text-green-600" />
        </div>
        
        {/* Contenido */}
        <div className="flex-1 min-w-0">
          {/* Título y Tiempo */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-sm text-gray-900 line-clamp-1">
              {venta.titulo}
            </h3>
            <div className="flex items-center gap-1 text-gray-500 flex-shrink-0">
              <Clock className="w-3 h-3" />
              <span className="text-xs font-medium whitespace-nowrap">
                {getRelativeTime(venta.fecha)}
              </span>
            </div>
          </div>
          
          {/* Descripción */}
          <p className="text-xs text-gray-600 mb-3 line-clamp-2">
            {venta.descripcion}
          </p>
          
          {/* Footer */}
          <div className="flex items-center justify-between">
            {/* Usuario */}
            <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-100 rounded-lg">
              <User className="w-3 h-3 text-gray-600" />
              <span className="text-xs font-semibold text-gray-700 truncate max-w-[100px]">
                {venta.nombreUsuario}
              </span>
            </div>
            
            {/* Monto */}
            <div className="flex items-center gap-1 px-2.5 py-1 bg-green-100 rounded-lg">
              <DollarSign className="w-3 h-3 text-green-700" />
              <span className="text-xs font-bold text-green-700">
                {formatCurrency(venta.monto)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
