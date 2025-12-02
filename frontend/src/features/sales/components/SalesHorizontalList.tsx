// src/features/sales/components/SalesHorizontalList.tsx
import { useState } from 'react';
import { Eye, User, Package, DollarSign, ShoppingBag, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import type { Venta } from '../types';
import { formatDate, formatCurrency, getTotalProductos } from '../types';

interface SalesHorizontalListProps {
  sales: Venta[];
  onViewDetail: (saleId: number) => void;
}

export const SalesHorizontalList = ({ sales, onViewDetail }: SalesHorizontalListProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.ceil(sales.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSales = sales.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) goToPage(currentPage - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) goToPage(currentPage + 1);
  };

  if (sales.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border-2 border-gray-200 p-12 text-center h-full flex flex-col items-center justify-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 mb-4">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-gray-900 text-xl font-bold mb-2">
          No se encontraron ventas
        </h3>
        <p className="text-gray-500 text-sm">
          Intenta ajustar los filtros de búsqueda
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border-2 border-gray-200 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b-2 border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Historial de Ventas</h2>
            <p className="text-xs text-gray-600 mt-0.5">
              {sales.length} venta{sales.length !== 1 ? 's' : ''} encontrada{sales.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="text-xs text-gray-500 font-medium">
            Pág. {currentPage} de {totalPages}
          </div>
        </div>
      </div>

      {/* Lista de ventas */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ maxHeight: 'calc(100vh - 300px)' }}>
        {currentSales.map((sale) => {
          const totalProductos = getTotalProductos(sale.detalles);
          const tiposProductos = sale.detalles.length;
          
          return (
            <div
              key={sale.id}
              className="bg-gradient-to-r from-gray-50 to-white rounded-xl border-2 border-gray-200 hover:border-gray-900 hover:shadow-md transition-all duration-300 overflow-hidden group"
            >
              <div className="p-3">
                <div className="flex items-center gap-3">
                  {/* Icono y ID */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <ShoppingBag className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Información principal */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-gray-900">
                        Venta #{sale.id}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(sale.createdAt)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mb-2">
                      <User className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-700 font-medium truncate">
                        {sale.usuario.name}
                      </span>
                    </div>

                    {/* Métricas en línea */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 px-2 py-1 bg-purple-50 rounded-md">
                        <Package className="w-3 h-3 text-purple-600" />
                        <span className="text-xs font-semibold text-purple-900">
                          {totalProductos}
                        </span>
                        <span className="text-xs text-purple-600">
                          ({tiposProductos})
                        </span>
                      </div>

                      <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-md">
                        <DollarSign className="w-3 h-3 text-green-600" />
                        <span className="text-sm font-bold text-green-700">
                          {formatCurrency(Number(sale.total))}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Botón de acción */}
                  <button
                    onClick={() => onViewDetail(sale.id)}
                    className="flex-shrink-0 p-2 bg-gray-100 hover:bg-gray-900 text-gray-700 hover:text-white rounded-lg transition-all duration-300 group-hover:scale-110"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer con paginación */}
      {totalPages > 1 && (
        <div className="p-4 border-t-2 border-gray-100 bg-gray-50">
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={goToPrevPage}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm font-medium"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Anterior</span>
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => goToPage(pageNum)}
                    className={`w-8 h-8 rounded-lg font-medium text-sm transition-all duration-200 ${
                      currentPage === pageNum
                        ? 'bg-gray-900 text-white shadow-md'
                        : 'border-2 border-gray-300 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-sm font-medium"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};