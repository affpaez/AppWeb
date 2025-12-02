// src/features/reports/components/SalesChart.tsx
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Loader2 } from 'lucide-react';
import type { DetalleDiario } from '../types';

interface SalesChartProps {
  data: DetalleDiario[];
  isLoading: boolean;
}

export const SalesChart = ({ data, isLoading }: SalesChartProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      day: 'numeric',
      month: 'short'
    });
  };

  // ✅ Tipos explícitos para Tooltip
  const tooltipFormatter = (value: number | string | Array<number | string>) => {
    if (typeof value === 'number') {
      return [formatCurrency(value), 'Ventas'];
    }
    return [value, 'Ventas'];
  };

  const tooltipLabelFormatter = (label: string) => {
    return formatDate(label);
  };

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm h-full">
      {/* Header con tema negro */}
      <div className="p-3 sm:p-4 border-b-2 border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-black to-gray-900 flex items-center justify-center shadow-lg flex-shrink-0">
            <TrendingUp size={20} className="text-white sm:w-6 sm:h-6" strokeWidth={2.5} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base sm:text-lg font-black text-gray-900 truncate">Tendencia de Ventas</h3>
            <p className="text-xs sm:text-sm text-gray-600 truncate">Evolución diaria de ingresos</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-6">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-8 sm:py-12">
            <Loader2 size={32} className="text-gray-900 animate-spin mb-3" strokeWidth={2.5} />
            <p className="text-sm text-gray-600">Cargando gráfica...</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#000000" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="fecha" 
                tickFormatter={formatDate}
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#6b7280' }}
              />
              <YAxis 
                tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#6b7280' }}
              />
              <Tooltip 
                formatter={tooltipFormatter}
                labelFormatter={tooltipLabelFormatter}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  fontSize: '14px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="totalVentas" 
                stroke="#000000" 
                strokeWidth={3}
                fill="url(#colorVentas)"
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};