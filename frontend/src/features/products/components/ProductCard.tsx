import type { Product } from '../types';
import { formatCurrency } from '../../../shared/utils/utils';
import { Edit, Trash2, Package, TrendingDown, DollarSign } from 'lucide-react';
import { cn } from '../../../shared/utils/cn';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  criticalThreshold?: number;
  lowThreshold?: number;
  minProfitMargin?: number;
}

export const ProductCard = ({ 
  product, 
  viewMode, 
  onEdit, 
  onDelete,
  criticalThreshold = 5,
  lowThreshold = 10,
  minProfitMargin = 20
}: ProductCardProps) => {
  const [showActions, setShowActions] = useState(false);
  
  // Usar umbrales dinámicos
  const isLowStock = product.stock <= lowThreshold;
  const isCriticalStock = product.stock <= criticalThreshold;
  const isActive = product.activo;

  // Calcular margen de ganancia
  const profitMargin = ((product.precio - product.costo) / product.costo) * 100;
  const profitAmount = product.precio - product.costo;

  // Determinar color del badge de margen
  const getProfitMarginColor = () => {
    if (profitMargin >= 50) {
      return {
        bg: 'bg-green-600',
        border: 'border-green-500',
        text: 'text-white'
      };
    } else if (profitMargin >= minProfitMargin) {
      return {
        bg: 'bg-gray-900',
        border: 'border-gray-800',
        text: 'text-white'
      };
    } else {
      return {
        bg: 'bg-gray-400',
        border: 'border-gray-300',
        text: 'text-white'
      };
    }
  };

  const marginColors = getProfitMarginColor();

  if (viewMode === 'list') {
    // VISTA LISTA
    return (
      <div className={cn(
        "group bg-white rounded-xl border-2 hover:shadow-lg transition-all",
        isCriticalStock ? 'border-gray-200 hover:border-red-400' :
        isLowStock ? 'border-gray-200 hover:border-orange-400' :
        'border-gray-200 hover:border-gray-900'
      )}>
        <div className="p-2.5 sm:p-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            
            <div className="flex items-center gap-2.5 flex-1 min-w-0">
              <div className={cn(
                'flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center overflow-hidden',
                isCriticalStock ? 'bg-red-100' : 
                isLowStock ? 'bg-orange-100' : 
                'bg-gray-100'
              )}>
                {product.imagen ? (
                  <img 
                    src={product.imagen} 
                    alt={product.nombre} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <Package size={24} className={cn(
                    isCriticalStock ? 'text-red-600' : 
                    isLowStock ? 'text-orange-600' : 
                    'text-gray-400'
                  )} strokeWidth={2} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                  <span className="text-[10px] font-mono font-bold text-white bg-gray-900 px-1.5 py-0.5 rounded border border-gray-800">
                    {product.codigo}
                  </span>
                  <span className={cn(
                    'px-1.5 py-0.5 text-[10px] font-bold rounded border',
                    isActive ? 'bg-green-100 text-green-700 border-green-300' : 'bg-gray-100 text-gray-600 border-gray-200'
                  )}>
                    {isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                  {product.nombre}
                </h3>
                <p className="text-[10px] text-gray-600 truncate font-medium">{product.categoria.nombre}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 justify-between sm:justify-end">
              <div className="text-center sm:text-right">
                <p className="text-[10px] text-gray-600 font-medium">Costo</p>
                <p className="text-xs font-bold text-gray-700">
                  {formatCurrency(product.costo)}
                </p>
              </div>
              <div className="text-center sm:text-right">
                <p className="text-[10px] text-gray-600 font-medium">Precio</p>
                <p className="text-sm font-black text-gray-900">
                  {formatCurrency(product.precio)}
                </p>
              </div>

              <div className="text-center sm:text-right">
                <p className="text-[10px] text-gray-600 font-medium">Stock</p>
                <p className={cn(
                  'text-sm font-black',
                  isCriticalStock ? 'text-red-600' : isLowStock ? 'text-orange-600' : 'text-green-600'
                )}>
                  {product.stock}
                </p>
              </div>

              <div className="flex items-center gap-0.5">
                <button
                  className="p-1.5 text-gray-900 hover:bg-gray-900 hover:text-white rounded-lg transition-colors border border-gray-300 hover:border-gray-900"
                  onClick={() => onEdit?.(product)}
                  title="Editar producto"
                >
                  <Edit size={14} strokeWidth={2.5} />
                </button>
                <button
                  className="p-1.5 text-gray-900 hover:bg-red-600 hover:text-white rounded-lg transition-colors border border-gray-300 hover:border-red-600"
                  onClick={() => onDelete?.(product)}
                  title="Eliminar producto"
                >
                  <Trash2 size={14} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VISTA GRID
  return (
    <div
      className={cn(
        'group bg-white rounded-xl border-2 transition-all flex flex-col h-full hover:shadow-xl hover:-translate-y-1',
        isCriticalStock ? 'border-gray-200 hover:border-red-400' : 
        isLowStock ? 'border-gray-200 hover:border-orange-400' : 
        'border-gray-200 hover:border-gray-900'
      )}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="relative">
        <div className={cn(
          'h-32 sm:h-40 flex items-center justify-center rounded-t-xl overflow-hidden border-b-2',
          isCriticalStock ? 'bg-red-100 border-red-200' : 
          isLowStock ? 'bg-orange-100 border-orange-200' : 
          'bg-gray-900 border-gray-800'
        )}>
          {product.imagen ? (
            <img
              src={product.imagen}
              alt={product.nombre}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="text-center">
              <Package
                size={40}
                className={cn(
                  'transition-transform group-hover:scale-110 mb-1',
                  isCriticalStock ? 'text-red-600' : 
                  isLowStock ? 'text-orange-600' : 
                  'text-white'
                )}
                strokeWidth={1.5}
              />
            </div>
          )}
        </div>

        {/* Badge de margen - SIN SIGNO + y CON COLORES DINÁMICOS */}
        <div className="absolute bottom-2 right-2">
          <div className={`text-xs font-black px-2.5 py-1 rounded-lg shadow-lg border-2 ${marginColors.bg} ${marginColors.border} ${marginColors.text}`}>
            {profitMargin.toFixed(0)}%
          </div>
        </div>

        {/* Badge activo/inactivo */}
        <div className="absolute top-2 right-2">
          <span className={cn(
            'px-2.5 py-1 text-xs font-bold rounded-lg shadow-lg border-2',
            isActive ? 'bg-green-600 text-white border-green-500' : 'bg-gray-500 text-white border-gray-400'
          )}>
            {isActive ? 'Activo' : 'Inactivo'}
          </span>
        </div>

        {/* Badge stock bajo/crítico */}
        {(isLowStock || isCriticalStock) && (
          <div className="absolute top-2 left-2">
            <div className={cn(
              'px-2.5 py-1.5 text-xs font-bold rounded-lg shadow-lg flex items-center gap-1.5 border-2',
              isCriticalStock ? 'bg-gray-900 text-white border-gray-800' : 'bg-gray-700 text-white border-gray-600'
            )}>
              <TrendingDown size={14} strokeWidth={2.5} />
              {isCriticalStock ? 'Stock Crítico' : 'Stock Bajo'}
            </div>
          </div>
        )}

        {/* Botones de acción en hover */}
        {showActions && (
          <div className="absolute inset-0 bg-black/40 rounded-t-xl flex items-center justify-center gap-2">
            <button
              className="p-2 bg-white text-gray-900 hover:bg-gray-900 hover:text-white rounded-lg shadow-xl transition-all hover:scale-110 border-2 border-gray-300"
              onClick={() => onEdit?.(product)}
              title="Editar producto"
            >
              <Edit size={16} strokeWidth={2.5} />
            </button>
            <button
              className="p-2 bg-white text-gray-900 hover:bg-red-600 hover:text-white rounded-lg shadow-xl transition-all hover:scale-110 border-2 border-gray-300"
              onClick={() => onDelete?.(product)}
              title="Eliminar producto"
            >
              <Trash2 size={16} strokeWidth={2.5} />
            </button>
          </div>
        )}
      </div>

      {/* Body con info */}
      <div className="p-2.5 sm:p-3 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono font-bold text-white bg-gray-900 px-1.5 py-0.5 rounded border border-gray-800">
            {product.codigo}
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
            {product.categoria.nombre}
          </span>
        </div>

        <h3 className="text-xs sm:text-sm font-black text-gray-900 mb-1 line-clamp-1">
          {product.nombre}
        </h3>

        <p className="text-[10px] text-gray-600 mb-2 line-clamp-2 h-7 font-medium">
          {product.descripcion}
        </p>

        <div className="space-y-1.5 mb-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-gray-600 font-medium flex items-center gap-0.5">
              <DollarSign size={10} strokeWidth={2.5} />
              Costo:
            </span>
            <span className="text-[10px] font-bold text-gray-700">
              {formatCurrency(product.costo)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-gray-600 font-medium">Ganancia:</span>
            <span className="text-[10px] font-black text-gray-900">
              {formatCurrency(profitAmount)}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t-2 border-gray-200 mt-auto">
          <div>
            <p className="text-[10px] text-gray-600 font-medium">Precio Venta</p>
            <p className="text-sm sm:text-base font-black text-gray-900">
              {formatCurrency(product.precio)}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[10px] text-gray-600 font-medium">Stock</p>
            <p className={cn(
              'text-base sm:text-lg font-black',
              isCriticalStock ? 'text-red-600' : isLowStock ? 'text-orange-600' : 'text-green-600'
            )}>
              {product.stock}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};