import { Plus, Trash2, Package, Clock } from 'lucide-react';
import { getRelativeTime } from '../../../shared/utils/utils';
import type { ActividadProducto } from '../types/types';

interface ProductoActivityCardProps {
  producto: ActividadProducto;
}

export const ProductoActivityCard = ({ producto }: ProductoActivityCardProps) => {
  const getConfig = () => {
    switch (producto.accion) {
      case 'nuevo':
        return {
          icon: Plus,
          iconBg: 'bg-blue-100',
          iconColor: 'text-blue-600',
          borderHover: 'hover:border-blue-400',
          badgeBg: 'bg-blue-100',
          badgeText: 'text-blue-700',
          label: 'NUEVO',
        };
      case 'eliminado':
        return {
          icon: Trash2,
          iconBg: 'bg-red-100',
          iconColor: 'text-red-600',
          borderHover: 'hover:border-red-400',
          badgeBg: 'bg-red-100',
          badgeText: 'text-red-700',
          label: 'ELIMINADO',
        };
      default:
        return {
          icon: Package,
          iconBg: 'bg-gray-100',
          iconColor: 'text-gray-600',
          borderHover: 'hover:border-gray-400',
          badgeBg: 'bg-gray-100',
          badgeText: 'text-gray-700',
          label: 'ACTUALIZADO',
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
          {/* Título y Tiempo */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4 className="font-bold text-sm text-gray-900 line-clamp-1">
              {producto.titulo}
            </h4>
            <div className="flex items-center gap-1 text-gray-500 flex-shrink-0">
              <Clock className="w-3 h-3" />
              <span className="text-xs font-medium whitespace-nowrap">
                {getRelativeTime(producto.fecha)}
              </span>
            </div>
          </div>
          
          {/* Descripción */}
          <p className="text-xs text-gray-600 mb-3">
            {producto.descripcion}
          </p>
          
          {/* Footer */}
          <div className="flex items-center justify-between">
            {/* Badge de acción */}
            <div className={`px-2.5 py-1 rounded-lg ${config.badgeBg}`}>
              <span className={`text-xs font-bold ${config.badgeText}`}>
                {config.label}
              </span>
            </div>
            
            {/* Stock si es nuevo */}
            {producto.accion === 'nuevo' && typeof producto.stock === 'number' && (
              <div className="text-right">
                <div className="text-xl font-black text-gray-900 leading-none">
                  {producto.stock}
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  {producto.stock === 1 ? 'unidad' : 'unidades'}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};