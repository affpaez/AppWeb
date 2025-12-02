import { useState } from 'react';
import { ShoppingCart, TrendingUp, Package, DollarSign, Loader2, AlertCircle, Plus, Filter } from 'lucide-react';
import { useSales } from '../hooks/useSales';
import { SalesFiltersCompact } from '../components/SalesFiltersCompact';
import { SalesHorizontalList } from '../components/SalesHorizontalList';
import { SaleDetailModal } from '../components/SaleDetailModal';
import { CreateSaleModal } from '../components/CreateSaleModal';
import { formatCurrency } from '../types';
import { useProducts } from '../../products/hooks/useProducts';

export const SalesPage = () => {
  const {
    sales,
    filters,
    isLoading,
    error,
    statistics,
    setSearchQuery,
    setDateRange,
    clearFilters,
    fetchSales,
  } = useSales();

  const { products } = useProducts();

  const [selectedSaleId, setSelectedSaleId] = useState<number | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const handleViewDetail = (saleId: number) => {
    setSelectedSaleId(saleId);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedSaleId(null);
  };

  const handleOpenCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleSaleCreated = () => {
    fetchSales();
    handleCloseCreateModal();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-gray-900 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Cargando ventas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="bg-white border-2 border-red-200 text-red-700 px-8 py-6 rounded-2xl flex items-center gap-4 shadow-lg max-w-md">
          <div className="p-3 bg-red-100 rounded-xl">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold mb-1">Error al cargar</h3>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-[1800px] mx-auto p-4 sm:p-6 lg:p-8">

        {/* Header: Título + Botones */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-black to-gray-900">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900">Gestión de Ventas</h1>
              <p className="text-xs sm:text-sm text-gray-600">
                Registra ventas, consulta historial y analiza estadísticas
              </p>
            </div>
          </div>

          <div className="flex gap-3 w-full lg:w-auto">
            <button
              onClick={handleOpenCreateModal}
              className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-gray-900 to-gray-700 text-white px-6 py-3 rounded-xl hover:from-gray-800 hover:to-gray-600 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold text-sm"
            >
              <Plus className="w-5 h-5" />
              <span>Nueva Venta</span>
            </button>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 border-2 border-gray-300 shadow-sm font-medium text-sm"
            >
              <Filter className="w-5 h-5" />
              <span className="hidden sm:inline">{showFilters ? 'Ocultar' : 'Mostrar'}</span>
              <span className="sm:hidden">Filtros</span>
            </button>
          </div>
        </div>

        {/* Filtros */}
        {showFilters && (
          <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-4 mb-8">
            <SalesFiltersCompact
              filters={filters}
              onSearchChange={setSearchQuery}
              onDateRangeChange={setDateRange}
              onClearFilters={clearFilters}
            />
          </div>
        )}

        {/* Lista de ventas */}
        <div className="mb-8">
          <SalesHorizontalList
            sales={sales}
            onViewDetail={handleViewDetail}
          />
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Ventas */}
          <div className="bg-white rounded-xl p-4 border-2 border-gray-200 hover:border-gray-900 hover:shadow-md transition-all duration-200">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gray-100 rounded-lg">
                <ShoppingCart className="w-5 h-5 text-gray-900" />
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium mb-0.5">Total Ventas</p>
                <p className="text-2xl font-bold text-gray-900">
                  {statistics.totalVentas}
                </p>
              </div>
            </div>
          </div>

          {/* Ingresos */}
          <div className="bg-white rounded-xl p-4 border-2 border-green-200 hover:border-green-600 hover:shadow-md transition-all duration-200">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-green-100 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium mb-0.5">Ingresos</p>
                <p className="text-xl font-bold text-green-600">
                  {formatCurrency(statistics.totalIngresos)}
                </p>
              </div>
            </div>
          </div>

          {/* Productos */}
          <div className="bg-white rounded-xl p-4 border-2 border-purple-200 hover:border-purple-600 hover:shadow-md transition-all duration-200">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-100 rounded-lg">
                <Package className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium mb-0.5">Productos</p>
                <p className="text-2xl font-bold text-purple-600">
                  {statistics.totalProductos}
                </p>
              </div>
            </div>
          </div>

          {/* Promedio */}
          <div className="bg-white rounded-xl p-4 border-2 border-orange-200 hover:border-orange-600 hover:shadow-md transition-all duration-200">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-orange-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium mb-0.5">Promedio</p>
                <p className="text-xl font-bold text-orange-600">
                  {formatCurrency(statistics.promedioVenta)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modales */}
        <SaleDetailModal
          isOpen={isDetailModalOpen}
          onClose={handleCloseDetailModal}
          saleId={selectedSaleId}
        />

        <CreateSaleModal
          isOpen={isCreateModalOpen}
          onClose={handleCloseCreateModal}
          products={products}
          onSuccess={handleSaleCreated}
        />
      </div>
    </div>
  );
};