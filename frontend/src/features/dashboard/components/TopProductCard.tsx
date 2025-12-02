// src/features/dashboard/components/TopProductCard.tsx
import { Crown, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../../../shared/utils/utils';

interface TopProductCardProps {
  producto: any;
  index: number;
  isExpanded: boolean;
  isBlurred: boolean;
  onClick: () => void;
}

export const TopProductCard = ({
  producto,
  index,
  isExpanded,
  isBlurred,
  onClick,
}: TopProductCardProps) => {
  const totalGenerado = (producto.precio || 0) * (producto.ventasMes || 0);
  const costoTotal = (producto.costo || 0) * (producto.ventasMes || 0);
  const gananciaNeta = totalGenerado - costoTotal;

  // Corona dorada fija
  const crownGradient = 'from-amber-300 via-amber-400 to-yellow-500';

  return (
    <div
      className={`relative transition-all duration-500`}
      style={{ overflow: 'visible' }}
    >
      <div
        onClick={onClick}
        className={`
          relative rounded-2xl border-2 transition-all duration-500 ease-out
          cursor-pointer flex-shrink-0
          ${isExpanded
            ? `
              w-[280px] sm:w-[300px]
              bg-gradient-to-br from-amber-50 to-yellow-50
              border-amber-400
              shadow-none
              z-20
              scale-100
            `
            : `
              w-[180px] sm:w-[200px]
              bg-white border-gray-200
              shadow-none
              hover:border-amber-400
              hover:shadow-none
              hover:z-30
            `
          }
          ${isBlurred && !isExpanded ? 'scale-95 opacity-50 blur-[2px]' : ''}
        `}
        style={{
          overflow: 'visible',
        }}
      >
        {/* Corona dorada solo al expandir */}
        {isExpanded && (
          <div className="absolute top-2 right-2 z-30">
            <div
              className={`
                w-9 h-9 rounded-full bg-gradient-to-br ${crownGradient}
                flex items-center justify-center
                border-2 border-white
                ${index === 0 ? 'animate-bounce' : ''}
              `}
            >
              <Crown className="text-white" size={14} fill="currentColor" />
            </div>
          </div>
        )}

        {/* Número de ranking */}
        <div className="absolute top-3 left-3 z-20">
          <div
            className={`
              w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
              transition-all duration-500
              ${isExpanded
                ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white'
                : 'bg-black text-white'}
            `}
          >
            {index + 1}
          </div>
        </div>

        {/* Contenido */}
        <div className={`${isExpanded ? 'p-4 pt-12' : 'p-3 pt-12'}`}>
          <h3
            className={`font-bold mb-3 transition-all duration-300 line-clamp-2
            ${
              isExpanded
                ? 'text-sm text-gray-800 min-h-[2.5rem]'
                : 'text-xs text-gray-700 min-h-[2rem]'
            }`}
          >
            {producto.titulo}
          </h3>

          {/* ------- Vista CERRADA ------- */}
          {!isExpanded && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <TrendingUp size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">Vendidos</span>
                </div>
                <span className="text-lg font-bold text-gray-800">
                  {producto.ventasMes || 0}
                </span>
              </div>

              <div className="pt-2 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">$ Ingresos</span>

                  {/* ⭐ ESTE ES EL CAMBIO: verde elegante */}
                  <span className="text-sm font-semibold text-emerald-600">
                    {formatCurrency(totalGenerado)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ------- Vista EXPANDIDA ------- */}
          {isExpanded && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white rounded-lg p-2 border-2 border-amber-200">
                  <div className="text-[10px] font-semibold text-amber-700 mb-0.5">
                    Total Vendido
                  </div>
                  <div className="text-xl font-bold text-amber-600">
                    {producto.ventasMes || 0}
                  </div>
                  <div className="text-[10px] text-amber-600">unidades</div>
                </div>

                <div className="bg-white rounded-lg p-2 border-2 border-emerald-200">
                  <div className="text-[10px] font-semibold text-emerald-700 mb-0.5">
                    Ingresos
                  </div>
                  <div className="text-base font-bold text-emerald-600">
                    {formatCurrency(totalGenerado)}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-2 border-2 border-purple-200">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="text-[10px] font-semibold text-purple-700">
                    Ganancia Neta
                  </div>
                  <div
                    className={`text-lg font-bold ${
                      gananciaNeta >= 0 ? 'text-purple-600' : 'text-red-600'
                    }`}
                  >
                    {formatCurrency(gananciaNeta)}
                  </div>
                </div>

                <div className="flex justify-between text-[10px]">
                  <span className="text-gray-600">Costo total:</span>
                  <span className="font-semibold text-gray-700">
                    {formatCurrency(costoTotal)}
                  </span>
                </div>

                <div className="flex justify-between text-[10px] mt-0.5">
                  <span className="text-gray-600">Costo unitario:</span>
                  <span className="font-semibold text-gray-700">
                    {formatCurrency(producto.costo || 0)}
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-lg p-2 border-2 border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-gray-600">
                    Precio unitario
                  </span>
                  <span className="text-sm font-bold text-gray-800">
                    {formatCurrency(producto.precio || 0)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
