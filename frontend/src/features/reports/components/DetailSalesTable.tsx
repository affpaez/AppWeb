// src/features/reports/components/DailySalesTable.tsx
import { Calendar, TrendingUp, TrendingDown, Loader2, Download } from 'lucide-react';
import { useState } from 'react';
import type { DetalleDiario, DateRange } from '../types';

interface DailySalesTableProps {
  data: DetalleDiario[];
  isLoading: boolean;
  dateRange: DateRange;
}

export const DailySalesTable = ({ data, isLoading, dateRange }: DailySalesTableProps) => {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatDateShort = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const sortedData = [...data].sort((a, b) => {
    if (sortOrder === 'desc') {
      return new Date(b.fecha).getTime() - new Date(a.fecha).getTime();
    }
    return new Date(a.fecha).getTime() - new Date(b.fecha).getTime();
  });

  const totalVentas = data.reduce((sum, d) => sum + d.totalVentas, 0);
  const promedioVentas = totalVentas / data.length;
  const mejorDia = [...data].sort((a, b) => b.totalVentas - a.totalVentas)[0];
  const peorDia = [...data].sort((a, b) => a.totalVentas - b.totalVentas)[0];

  const exportToCSV = () => {
    const headers = ['Fecha', 'Total Ventas'];
    const rows = sortedData.map(d => [
      formatDateShort(d.fecha),
      d.totalVentas.toString()
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `ventas_diarias_${dateRange.fechaInicio}_${dateRange.fechaFin}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm overflow-hidden">
      {/* Header con tema negro */}
      <div className="p-3 sm:p-4 border-b-2 border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-black to-gray-900 flex items-center justify-center shadow-lg flex-shrink-0">
              <Calendar size={20} className="text-white" strokeWidth={2.5} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base sm:text-lg font-black text-gray-900 truncate">Detalle Diario de Ventas</h3>
              <p className="text-xs sm:text-sm text-gray-600">{data.length} días registrados</p>
            </div>
          </div>

          <button
            onClick={exportToCSV}
            className="px-3 py-2 bg-gradient-to-br from-black to-gray-900 text-white rounded-lg hover:from-gray-900 hover:to-black transition-all flex items-center justify-center gap-2 text-sm font-bold shadow-md hover:shadow-lg w-full sm:w-auto"
          >
            <Download size={16} strokeWidth={2.5} />
            <span className="hidden sm:inline">Exportar CSV</span>
            <span className="sm:hidden">Exportar</span>
          </button>
        </div>
      </div>

      {/* Estadísticas Rápidas */}
      <div className="p-3 sm:p-4 bg-gray-50 border-b-2 border-gray-100">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {/* Total Período - Solo borde negro, sin fondo */}
          <div className="bg-white p-2 sm:p-3 rounded-xl border-2 border-gray-900 shadow-sm">
            <p className="text-xs text-gray-700 font-bold mb-1">Total Período</p>
            <p className="text-sm sm:text-lg font-black text-gray-900 truncate">{formatCurrency(totalVentas)}</p>
          </div>
          
          {/* Promedio Diario */}
          <div className="bg-white p-2 sm:p-3 rounded-xl border-2 border-blue-200 bg-blue-50">
            <p className="text-xs text-blue-700 font-bold mb-1">Promedio Diario</p>
            <p className="text-sm sm:text-lg font-black text-blue-700 truncate">{formatCurrency(promedioVentas)}</p>
          </div>
          
          {/* Mejor Día */}
          <div className="bg-white p-2 sm:p-3 rounded-xl border-2 border-green-200 bg-green-50">
            <p className="text-xs text-green-700 font-bold mb-1 flex items-center gap-1">
              <TrendingUp size={12} strokeWidth={2.5} /> Mejor Día
            </p>
            <p className="text-sm sm:text-lg font-black text-green-700 truncate">{formatCurrency(mejorDia?.totalVentas || 0)}</p>
            <p className="text-xs text-green-600 font-medium truncate">{formatDateShort(mejorDia?.fecha || '')}</p>
          </div>
          
          {/* Más Bajo */}
          <div className="bg-white p-2 sm:p-3 rounded-xl border-2 border-red-200 bg-red-50">
            <p className="text-xs text-red-700 font-bold mb-1 flex items-center gap-1">
              <TrendingDown size={12} strokeWidth={2.5} /> Más Bajo
            </p>
            <p className="text-sm sm:text-lg font-black text-red-700 truncate">{formatCurrency(peorDia?.totalVentas || 0)}</p>
            <p className="text-xs text-red-600 font-medium truncate">{formatDateShort(peorDia?.fecha || '')}</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="p-3 sm:p-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-8">
            <Loader2 size={32} className="text-gray-900 animate-spin mb-3" strokeWidth={2.5} />
            <p className="text-sm text-gray-600">Cargando detalle...</p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-3 sm:mx-0">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b-2 border-gray-300 bg-gray-50">
                  <th 
                    className="text-left py-3 px-3 sm:px-4 text-xs font-black text-gray-900 uppercase tracking-wide cursor-pointer hover:bg-gray-100"
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  >
                    <div className="flex items-center gap-2">
                      Fecha
                      {sortOrder === 'desc' ? <TrendingDown size={14} strokeWidth={2.5} /> : <TrendingUp size={14} strokeWidth={2.5} />}
                    </div>
                  </th>
                  <th className="text-right py-3 px-3 sm:px-4 text-xs font-black text-gray-900 uppercase tracking-wide">
                    Total Ventas
                  </th>
                  <th className="text-right py-3 px-3 sm:px-4 text-xs font-black text-gray-900 uppercase tracking-wide hidden sm:table-cell">
                    vs Promedio
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedData.map((dia, index) => {
                  const diffVsPromedio = dia.totalVentas - promedioVentas;
                  const percentDiff = (diffVsPromedio / promedioVentas) * 100;
                  const isAboveAverage = dia.totalVentas >= promedioVentas;
                  const isBestDay = dia.totalVentas === mejorDia?.totalVentas;
                  
                  return (
                    <tr 
                      key={dia.fecha}
                      className={`
                        border-b border-gray-100 hover:bg-gray-50 transition-colors
                        ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}
                      `}
                    >
                      {/* Fecha */}
                      <td className="py-3 px-3 sm:px-4">
                        <div>
                          <p className="font-bold text-gray-900 text-xs sm:text-sm">
                            {formatDateShort(dia.fecha)}
                          </p>
                          <p className="text-xs text-gray-600 capitalize hidden sm:block font-medium">
                            {new Date(dia.fecha).toLocaleDateString('es-MX', { weekday: 'long' })}
                          </p>
                        </div>
                      </td>
                      
                      {/* Total Ventas */}
                      <td className="py-3 px-3 sm:px-4 text-right">
                        <p className="font-black text-gray-900 text-xs sm:text-base">
                          {formatCurrency(dia.totalVentas)}
                        </p>
                      </td>
                      
                      {/* vs Promedio - Corregido para día único */}
                      <td className="py-3 px-3 sm:px-4 text-right hidden sm:table-cell">
                        {data.length === 1 ? (
                          <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-black bg-gradient-to-br from-gray-100 to-gray-200 text-gray-700 border-2 border-gray-300">
                            <Calendar size={12} strokeWidth={3} />
                            <span>Día único</span>
                          </div>
                        ) : isBestDay ? (
                          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-black bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-md">
                            <TrendingUp size={12} strokeWidth={3} />
                            +{percentDiff.toFixed(1)}%
                          </div>
                        ) : (
                          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-black ${
                            isAboveAverage 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {isAboveAverage ? (
                              <TrendingUp size={12} strokeWidth={3} />
                            ) : (
                              <TrendingDown size={12} strokeWidth={3} />
                            )}
                            {isAboveAverage ? '+' : ''}{percentDiff.toFixed(1)}%
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              
              {/* Footer con tema negro */}
              <tfoot className="bg-gradient-to-r from-gray-900 to-black border-t-2 border-gray-800">
                <tr>
                  <td className="py-3 px-3 sm:px-4 font-black text-white text-xs sm:text-base">
                    TOTAL ({data.length} días)
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-right font-black text-white text-sm sm:text-lg">
                    {formatCurrency(totalVentas)}
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-right text-xs sm:text-sm text-gray-300 font-bold hidden sm:table-cell">
                    Promedio: {formatCurrency(promedioVentas)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};