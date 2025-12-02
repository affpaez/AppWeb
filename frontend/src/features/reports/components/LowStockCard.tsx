// src/features/reports/components/LowStockCard.tsx
import { AlertTriangle, Package, Loader2 } from 'lucide-react';
import { useStockSettings } from '../../products/hooks/useStockSettings';
import type { LowStockProduct } from '../types';

interface LowStockCardProps {
  products: LowStockProduct[];
  isLoading: boolean;
}

export const LowStockCard = ({ products, isLoading }: LowStockCardProps) => {
  // 🔥 Obtener configuración dinámica
  const { settings } = useStockSettings();
  
  // 🔥 Función para determinar el color según umbrales configurados
  const getStockColor = (stock: number) => {
    if (stock === 0) {
      return 'bg-red-100 text-red-700 border-2 border-red-300';
    } else if (stock <= settings.criticalThreshold) {
      return 'bg-red-100 text-red-700 border-2 border-red-300';
    } else if (stock <= settings.lowThreshold) {
      return 'bg-orange-100 text-orange-700 border-2 border-orange-300';
    } else {
      return 'bg-yellow-100 text-yellow-700 border-2 border-yellow-300';
    }
  };

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      {/* Header con tema negro */}
      <div className="p-3 sm:p-4 border-b-2 border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-black to-gray-900 flex items-center justify-center shadow-lg flex-shrink-0">
            <AlertTriangle size={20} className="text-white" strokeWidth={2.5} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base sm:text-lg font-black text-gray-900 truncate">Productos con Bajo Stock</h3>
            <p className="text-xs sm:text-sm text-gray-600 truncate">
              {isLoading ? 'Cargando...' : `${products.length} producto${products.length !== 1 ? 's' : ''} requiere${products.length !== 1 ? 'n' : ''} atención`}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 size={32} className="text-gray-900 animate-spin mb-3" strokeWidth={2.5} />
            <p className="text-sm text-gray-600">Cargando productos...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-green-100 flex items-center justify-center mb-3">
              <Package size={24} className="sm:w-8 sm:h-8 text-green-600" strokeWidth={2} />
            </div>
            <p className="text-sm font-semibold text-gray-900 mb-1">¡Todo está bien!</p>
            <p className="text-xs text-gray-600">No hay productos con bajo stock</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-thin">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border-2 border-gray-200 hover:border-gray-900"
              >
                <div className="flex-1 min-w-0 mr-2 sm:mr-3">
                  <p className="font-bold text-sm sm:text-base text-gray-900 truncate">{product.nombre}</p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-xs font-bold text-gray-700 bg-white px-2 py-0.5 rounded-full border-2 border-gray-300">
                      {product.codigo}
                    </span>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border-2 border-blue-300">
                      {product.categoria}
                    </span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <div className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-black text-xs sm:text-sm whitespace-nowrap ${getStockColor(product.stock)}`}>
                    {product.stock} {product.stock === 1 ? 'ud' : 'uds'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};