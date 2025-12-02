// src/features/reports/components/TopSellingCard.tsx
import { TrendingUp, Award, Loader2, Package } from 'lucide-react';
import type { TopSellingProduct } from '../types';

interface TopSellingCardProps {
  products: TopSellingProduct[];
  isLoading: boolean;
}

export const TopSellingCard = ({ products, isLoading }: TopSellingCardProps) => {
  // Calcular total vendido
  const totalVendido = products.reduce((sum, p) => sum + p.totalVendido, 0);

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      {/* Header con tema negro */}
      <div className="p-3 sm:p-4 border-b-2 border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-black to-gray-900 flex items-center justify-center shadow-lg flex-shrink-0">
            <TrendingUp size={20} className="text-white" strokeWidth={2.5} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base sm:text-lg font-black text-gray-900 truncate">Productos Más Vendidos</h3>
            <p className="text-xs sm:text-sm text-gray-600 truncate">
              {isLoading ? 'Cargando...' : `${totalVendido.toLocaleString()} unidades vendidas`}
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
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-100 flex items-center justify-center mb-3">
              <Package size={24} className="sm:w-8 sm:h-8 text-gray-400" strokeWidth={2} />
            </div>
            <p className="text-sm font-semibold text-gray-900 mb-1">Sin datos de ventas</p>
            <p className="text-xs text-gray-600">No hay productos vendidos aún</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-thin">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors border-2 border-gray-200 hover:border-gray-900"
              >
                {/* Ranking Badge - Top 3 con gradientes especiales, resto negro */}
                <div className={`
                  w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-black text-xs sm:text-sm flex-shrink-0 shadow-md
                  ${index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-500 text-white' :
                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white' :
                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-500 text-white' :
                    'bg-gradient-to-br from-black to-gray-900 text-white'}
                `}>
                  {index < 3 ? <Award size={14} strokeWidth={3} /> : index + 1}
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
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

                {/* Cantidad Vendida */}
                <div className="flex-shrink-0">
                  <div className="px-2 sm:px-3 py-1 sm:py-1.5 bg-green-100 text-green-700 rounded-lg font-black text-xs sm:text-sm border-2 border-green-300 whitespace-nowrap">
                    {product.totalVendido.toLocaleString()} 
                    <span className="hidden sm:inline"> vendidos</span>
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