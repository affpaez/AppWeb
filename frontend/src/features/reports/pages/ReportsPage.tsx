// src/features/reports/pages/ReportsPage.tsx
import { BarChart3, TrendingUp, Package, DollarSign, Calendar, Percent, AlertCircle, X } from 'lucide-react';
import { useState } from 'react';
import { useReports } from '../hooks/useReports';
import { useStockSettings } from '../../products/hooks/useStockSettings';
import { LowStockCard } from '../components/LowStockCard';
import { TopSellingCard } from '../components/TopSellingCard';
import { BalanceCard } from '../components/BalanceCard';
import { DateRangeSelector } from '../components/DateRangeSelector';
import { DailySalesTable } from '../components/DetailSalesTable';
import { SalesChart } from '../components/SalesChart';
import type { DateRange } from '../types';

type TabType = 'productos' | 'inventario';

// ✅ Componente KPI Card con tema negro
interface KPICardProps {
  title: string;
  value: number;
  type: 'currency' | 'number' | 'percentage';
  icon: React.ElementType;
  color: 'gray' | 'green' | 'blue' | 'purple' | 'orange';
  loading?: boolean;
}

const KPICard = ({ title, value, type, icon: Icon, color, loading }: KPICardProps) => {
  const textColors = {
    gray: 'text-gray-900',
    green: 'text-green-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600'
  };

  const formatValue = () => {
    if (loading) return '---';
    if (type === 'currency') {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 0,
      }).format(value);
    }
    if (type === 'percentage') {
      return `${value.toFixed(1)}%`;
    }
    return value.toLocaleString();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-3 sm:p-4 hover:border-gray-900 transition-all duration-200">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-black to-gray-900 flex items-center justify-center flex-shrink-0">
          <Icon size={16} className="sm:w-[18px] sm:h-[18px] text-white" strokeWidth={2.5} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-gray-600 font-medium mb-0.5 truncate">{title}</p>
          <p className={`text-base sm:text-lg font-bold ${textColors[color]} truncate`}>{formatValue()}</p>
        </div>
      </div>
    </div>
  );
};

// ✅ Componente principal ReportsPage
export const ReportsPage = () => {
  const [activeTab, setActiveTab] = useState<TabType>('productos');
  const { settings } = useStockSettings();

  const {
    lowStock,
    topSelling,
    balance,
    isLoadingLowStock,
    isLoadingTopSelling,
    isLoadingBalance,
    isExporting,
    error,
    fetchBalance,
    exportBalance,
    clearBalance,
  } = useReports();

  const handleDateRangeSearch = (dateRange: DateRange) => {
    fetchBalance(dateRange);
  };

  const margenGanancia = balance?.resumen.totalVentas 
    ? (balance.resumen.ganancia / balance.resumen.totalVentas) * 100
    : 0;
  
  const ticketPromedio = balance?.resumen.cantidadVentas
    ? balance.resumen.totalVentas / balance.resumen.cantidadVentas
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6">
        {/* Header Mejorado con Icono */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 sm:gap-4 mb-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-black to-gray-900 flex items-center justify-center shadow-lg flex-shrink-0">
              <BarChart3 size={20} className="sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900">Reportes y Análisis</h1>
              <p className="text-xs sm:text-sm text-gray-600">
                Monitorea ventas, inventario y estadísticas clave
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 ml-14 sm:ml-16">
            <Calendar size={14} className="text-gray-400" />
            <p className="text-xs sm:text-sm text-gray-500">
              {new Date().toLocaleDateString('es-MX', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}
            </p>
          </div>
        </div>

        {/* Stats Cards - Todos con iconos negros */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mb-6 sm:mb-8">
          <KPICard
            title="Total Ventas"
            value={balance?.resumen.totalVentas || 0}
            type="currency"
            icon={DollarSign}
            color="gray"
            loading={isLoadingBalance}
          />
          <KPICard
            title="Ganancia"
            value={balance?.resumen.ganancia || 0}
            type="currency"
            icon={TrendingUp}
            color="green"
            loading={isLoadingBalance}
          />
          <KPICard
            title="Margen"
            value={margenGanancia}
            type="percentage"
            icon={Percent}
            color="blue"
            loading={isLoadingBalance}
          />
          <KPICard
            title="Ticket Prom."
            value={ticketPromedio}
            type="currency"
            icon={DollarSign}
            color="purple"
            loading={isLoadingBalance}
          />
          <KPICard
            title="Alertas Stock"
            value={lowStock.length}
            type="number"
            icon={Package}
            color="orange"
            loading={isLoadingLowStock}
          />
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {/* 🎯 ANÁLISIS DE VENTAS - SECCIÓN PRINCIPAL */}
        <div className="mb-6 sm:mb-8">
          <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm p-4 sm:p-6">
            {/* Título de Sección con Icono Negro y Botón Limpiar */}
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-black to-gray-900">
                <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <h2 className="text-lg sm:text-xl font-black text-gray-900">Análisis de Ventas</h2>
                <p className="text-xs sm:text-sm text-gray-600">Consulta el rendimiento por periodo</p>
              </div>
              {balance && (
                <button
                  onClick={clearBalance}
                  className="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-900 hover:text-gray-900 transition-all flex items-center gap-2 text-sm font-bold shadow-sm hover:shadow-md flex-shrink-0"
                  title="Limpiar filtros"
                >
                  <X size={16} strokeWidth={2.5} />
                  <span className="hidden sm:inline">Limpiar</span>
                </button>
              )}
            </div>

            {/* Selector de Fechas - COMPONENTE PRINCIPAL */}
            <div className="mb-4 sm:mb-6">
              <DateRangeSelector 
                onSearch={handleDateRangeSearch}
                isLoading={isLoadingBalance}
              />
            </div>

            {/* Grid: Gráfica + Balance */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="lg:col-span-2">
                {balance && balance.detalleDiario.length > 0 ? (
                  <SalesChart 
                    data={balance.detalleDiario}
                    isLoading={isLoadingBalance}
                  />
                ) : (
                  <div className="bg-gray-50 rounded-xl border-2 border-gray-200 p-8 sm:p-12 flex flex-col items-center justify-center h-full">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-100 flex items-center justify-center mb-3 sm:mb-4">
                      <BarChart3 size={24} className="sm:w-8 sm:h-8 text-gray-400" strokeWidth={2} />
                    </div>
                    <p className="text-sm font-semibold text-gray-900 mb-1">Sin datos de gráfica</p>
                    <p className="text-xs text-gray-500 text-center">Selecciona un rango de fechas para ver el análisis</p>
                  </div>
                )}
              </div>
              <div>
                <BalanceCard
                  balance={balance}
                  isLoading={isLoadingBalance}
                  isExporting={isExporting}
                  onExport={exportBalance}
                />
              </div>
            </div>

            {/* Tabla Detallada (si hay datos) */}
            {balance && balance.detalleDiario.length > 0 && (
              <div className="mt-4 sm:mt-6">
                <DailySalesTable 
                  data={balance.detalleDiario}
                  isLoading={isLoadingBalance}
                  dateRange={{
                    fechaInicio: balance.resumen.fechaInicio,
                    fechaFin: balance.resumen.fechaFin
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Tabs estilo carpeta - Como Dashboard */}
        <div className="mb-0">
          <div className="flex items-end gap-0.5 overflow-x-auto pb-0 scrollbar-hide">
            <button
              onClick={() => setActiveTab('productos')}
              className={`
                relative px-5 sm:px-7 py-3 rounded-t-xl font-bold text-sm transition-all duration-200
                flex items-center gap-2.5 border-2 border-b-0 whitespace-nowrap
                ${activeTab === 'productos'
                  ? 'bg-white text-gray-900 border-gray-300 shadow-lg scale-[1.02] z-20'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 border-gray-300 hover:scale-[1.01] z-10'
                }
              `}
              style={{
                clipPath: activeTab === 'productos' 
                  ? 'polygon(0 100%, 0 8%, 8% 0, 92% 0, 100% 8%, 100% 100%)'
                  : 'polygon(0 100%, 0 12%, 10% 0, 90% 0, 100% 12%, 100% 100%)'
              }}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === 'productos' ? 'bg-gradient-to-br from-black to-gray-900' : 'bg-gray-300'}`}>
                <TrendingUp size={16} strokeWidth={2.5} className={activeTab === 'productos' ? 'text-white' : 'text-gray-600'} />
              </div>
              <span>Top Productos</span>
            </button>
            <button
              onClick={() => setActiveTab('inventario')}
              className={`
                relative px-5 sm:px-7 py-3 rounded-t-xl font-bold text-sm transition-all duration-200
                flex items-center gap-2.5 border-2 border-b-0 whitespace-nowrap
                ${activeTab === 'inventario'
                  ? 'bg-white text-gray-900 border-gray-300 shadow-lg scale-[1.02] z-20'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 border-gray-300 hover:scale-[1.01] z-10'
                }
              `}
              style={{
                clipPath: activeTab === 'inventario' 
                  ? 'polygon(0 100%, 0 8%, 8% 0, 92% 0, 100% 8%, 100% 100%)'
                  : 'polygon(0 100%, 0 12%, 10% 0, 90% 0, 100% 12%, 100% 100%)'
              }}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === 'inventario' ? 'bg-gradient-to-br from-black to-gray-900' : 'bg-gray-300'}`}>
                <Package size={16} strokeWidth={2.5} className={activeTab === 'inventario' ? 'text-white' : 'text-gray-600'} />
              </div>
              <span>Control de Stock</span>
            </button>
          </div>
        </div>

        {/* Tab Content - Contenedor tipo carpeta */}
        <div className="bg-white border-2 border-gray-300 rounded-tr-xl rounded-br-xl rounded-bl-xl shadow-xl relative p-4 sm:p-6" style={{ marginTop: '-1px' }}>
          {/* TOP PRODUCTOS */}
          {activeTab === 'productos' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-black to-gray-900">
                  <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex-1">
                  <h2 className="text-sm sm:text-base font-black text-gray-900">Productos Más Vendidos</h2>
                  <p className="text-xs text-gray-600">Total: {topSelling.reduce((sum, p) => sum + p.totalVendido, 0).toLocaleString()} unidades</p>
                </div>
              </div>
              <TopSellingCard products={topSelling} isLoading={isLoadingTopSelling} />
            </div>
          )}

          {/* CONTROL DE STOCK */}
          {activeTab === 'inventario' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-black to-gray-900">
                  <Package className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex-1">
                  <h2 className="text-sm sm:text-base font-black text-gray-900">Control de Stock</h2>
                  <p className="text-xs text-gray-600">Alertas y productos con bajo inventario</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
                <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-3 sm:p-4 hover:border-red-600 transition-all duration-200">
                  <p className="text-xs text-gray-600 font-medium mb-1">Sin Stock</p>
                  <p className="text-xl sm:text-2xl font-bold text-red-600">
                    {lowStock.filter(p => p.stock === 0).length}
                  </p>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-3 sm:p-4 hover:border-orange-600 transition-all duration-200">
                  <p className="text-xs text-gray-600 font-medium mb-1 truncate">Stock Crítico</p>
                  <p className="text-xl sm:text-2xl font-bold text-orange-600">
                    {lowStock.filter(p => p.stock > 0 && p.stock <= settings.criticalThreshold).length}
                  </p>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-3 sm:p-4 hover:border-gray-900 transition-all duration-200">
                  <p className="text-xs text-gray-600 font-medium mb-1">Total Alertas</p>
                  <p className="text-xl sm:text-2xl font-bold text-gray-900">{lowStock.length}</p>
                </div>
              </div>
              <LowStockCard products={lowStock} isLoading={isLoadingLowStock} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};