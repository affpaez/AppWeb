// src/features/reports/components/BalanceCard.tsx
import { DollarSign, TrendingUp, ShoppingCart, Download, Loader2, Calendar, Percent } from 'lucide-react';
import type { BalanceReport, DateRange } from '../types';

interface BalanceCardProps {
  balance: BalanceReport | null;
  isLoading: boolean;
  isExporting: boolean;
  onExport: (dateRange?: DateRange) => void;
}

export const BalanceCard = ({ balance, isLoading, isExporting, onExport }: BalanceCardProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const handleExport = () => {
    if (balance?.resumen) {
      onExport({
        fechaInicio: balance.resumen.fechaInicio,
        fechaFin: balance.resumen.fechaFin
      });
    }
  };

  // Calcular métricas adicionales
  const margenGanancia = balance?.resumen.totalVentas 
    ? ((balance.resumen.ganancia / balance.resumen.totalVentas) * 100).toFixed(1)
    : '0';

  const ticketPromedio = balance?.resumen.cantidadVentas
    ? balance.resumen.totalVentas / balance.resumen.cantidadVentas
    : 0;

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
      {/* Header con tema negro */}
      <div className="p-3 sm:p-4 border-b-2 border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100 flex-shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-black to-gray-900 flex items-center justify-center shadow-lg flex-shrink-0">
              <DollarSign size={20} className="text-white" strokeWidth={2.5} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base sm:text-lg font-black text-gray-900 truncate">Balance General</h3>
              {balance?.resumen && (
                <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 truncate">
                  <Calendar size={12} className="flex-shrink-0" />
                  <span className="truncate">
                    {formatDate(balance.resumen.fechaInicio)} - {formatDate(balance.resumen.fechaFin)}
                  </span>
                </p>
              )}
            </div>
          </div>
          
          {/* Botón Exportar */}
          {balance && !isLoading && (
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="px-3 py-2 bg-gradient-to-br from-black to-gray-900 text-white rounded-lg hover:from-gray-900 hover:to-black disabled:opacity-50 transition-all flex items-center gap-2 text-sm font-bold shadow-md hover:shadow-lg w-full sm:w-auto justify-center flex-shrink-0"
            >
              <Download size={16} strokeWidth={2.5} />
              <span className="hidden sm:inline">{isExporting ? 'Exportando...' : 'Exportar'}</span>
              <span className="sm:hidden">{isExporting ? '...' : 'CSV'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-6 sm:py-8 flex-1">
            <Loader2 size={28} className="text-gray-900 animate-spin mb-2 sm:mb-3" strokeWidth={2.5} />
            <p className="text-xs sm:text-sm text-gray-600">Cargando balance...</p>
          </div>
        ) : !balance ? (
          <div className="flex flex-col items-center justify-center py-6 sm:py-8 flex-1">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-100 flex items-center justify-center mb-2 sm:mb-3">
              <DollarSign size={24} className="text-gray-400" strokeWidth={2} />
            </div>
            <p className="text-sm font-medium text-gray-900 mb-1 text-center">Sin datos de balance</p>
            <p className="text-xs text-gray-600 text-center">Selecciona un rango de fechas</p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4 flex-1">
            {/* Métricas principales - Grid ajustado para no cortarse */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
              {/* Total Ventas - Borde Negro */}
              <div className="bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-gray-900 shadow-sm">
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <DollarSign size={14} className="text-gray-900 flex-shrink-0" strokeWidth={2.5} />
                  <p className="text-xs font-bold text-gray-700 uppercase truncate">Ventas</p>
                </div>
                <p className="text-sm sm:text-base lg:text-lg font-black text-gray-900 truncate">
                  {formatCurrency(balance.resumen.totalVentas)}
                </p>
              </div>

              {/* Total Costo - Solo borde rojo */}
              <div className="bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-red-300 shadow-sm">
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <TrendingUp size={14} className="text-red-600 flex-shrink-0" strokeWidth={2.5} />
                  <p className="text-xs font-bold text-gray-700 uppercase truncate">Costos</p>
                </div>
                <p className="text-sm sm:text-base lg:text-lg font-black text-red-700 truncate">
                  {formatCurrency(balance.resumen.totalCosto)}
                </p>
              </div>

              {/* Ganancia - Solo borde verde */}
              <div className="bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-green-300 shadow-sm">
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <TrendingUp size={14} className="text-green-600 flex-shrink-0" strokeWidth={2.5} />
                  <p className="text-xs font-bold text-gray-700 uppercase truncate">Ganancia</p>
                </div>
                <p className="text-sm sm:text-base lg:text-lg font-black text-green-700 truncate">
                  {formatCurrency(balance.resumen.ganancia)}
                </p>
              </div>

              {/* Margen de Ganancia - Solo borde azul */}
              <div className="bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-blue-300 shadow-sm">
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <Percent size={14} className="text-blue-600 flex-shrink-0" strokeWidth={2.5} />
                  <p className="text-xs font-bold text-gray-700 uppercase truncate">Margen</p>
                </div>
                <p className="text-sm sm:text-base lg:text-lg font-black text-blue-700 truncate">
                  {margenGanancia}%
                </p>
              </div>

              {/* Ticket Promedio - Solo borde morado */}
              <div className="bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-purple-300 shadow-sm">
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <ShoppingCart size={14} className="text-purple-600 flex-shrink-0" strokeWidth={2.5} />
                  <p className="text-xs font-bold text-gray-700 uppercase truncate">Ticket</p>
                </div>
                <p className="text-sm sm:text-base lg:text-lg font-black text-purple-700 truncate">
                  {formatCurrency(ticketPromedio)}
                </p>
              </div>

              {/* Cantidad Ventas - Solo borde amarillo */}
              <div className="bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 border-amber-300 shadow-sm">
                <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                  <ShoppingCart size={14} className="text-amber-600 flex-shrink-0" strokeWidth={2.5} />
                  <p className="text-xs font-bold text-gray-700 uppercase truncate">Transac.</p>
                </div>
                <p className="text-sm sm:text-base lg:text-lg font-black text-amber-700 truncate">
                  {balance.resumen.cantidadVentas}
                </p>
              </div>
            </div>

            {/* Información adicional con tema negro */}
            {balance.detalleDiario.length > 0 && (
              <div className="bg-gradient-to-r from-gray-900 to-black p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 border-gray-800 shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-black text-white mb-1 truncate">
                      Detalle Diario Disponible
                    </p>
                    <p className="text-xs text-gray-300 truncate">
                      {balance.detalleDiario.length} días registrados
                    </p>
                  </div>
                  <div className="text-left sm:text-right flex-shrink-0">
                    <p className="text-xs text-gray-300 mb-1">Promedio Diario</p>
                    <p className="text-sm sm:text-base font-black text-white">
                      {formatCurrency(balance.resumen.totalVentas / balance.detalleDiario.length)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};