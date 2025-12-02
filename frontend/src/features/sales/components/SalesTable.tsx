// src/features/sales/components/SalesTable.tsx

import { useState } from 'react';
import { Eye, User, Calendar, Package, DollarSign, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Venta } from '../types';
import { formatDate, formatCurrency, getTotalProductos } from '../types';

interface SalesTableProps {
  sales: Venta[];
  onViewDetail: (saleId: number) => void;
}

export const SalesTable = ({ sales, onViewDetail }: SalesTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // 10 ventas por página (5 por columna)

  // Calcular paginación
  const totalPages = Math.ceil(sales.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSales = sales.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  // Generar números de página para mostrar
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  if (sales.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border-2 border-gray-200 p-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-50 mb-4">
          <ShoppingBag className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-gray-900 text-xl font-bold mb-2">
          No se encontraron ventas
        </h3>
        <p className="text-gray-500 text-sm">
          Intenta ajustar los filtros de búsqueda o crea una nueva venta
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Info de paginación */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <p>
          Mostrando <span className="font-semibold text-gray-900">{startIndex + 1}</span> a{' '}
          <span className="font-semibold text-gray-900">{Math.min(endIndex, sales.length)}</span> de{' '}
          <span className="font-semibold text-gray-900">{sales.length}</span> ventas
        </p>
        <p className="text-gray-500">
          Página {currentPage} de {totalPages}
        </p>
      </div>

      {/* Grid de 2 COLUMNAS para las ventas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {currentSales.map((sale) => {
          const totalProductos = getTotalProductos(sale.detalles);
          const tiposProductos = sale.detalles.length;
          
          return (
            <div
              key={sale.id}
              className="bg-white rounded-xl shadow-sm border-2 border-gray-200 hover:border-gray-900 hover:shadow-md transition-all duration-300 overflow-hidden group"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-gray-900 to-gray-700 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                      <ShoppingBag className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-base font-bold text-white">
                      Venta #{sale.id}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-white/90">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      {new Date(sale.createdAt).toLocaleDateString('es-MX', { 
                        day: '2-digit', 
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                {/* Cliente */}
                <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
                  <User className="w-4 h-4 text-white/70" />
                  <span className="text-sm font-medium text-white">
                    {sale.usuario.name}
                  </span>
                </div>
              </div>

              {/* Body con información de productos y total */}
              <div className="p-4 space-y-3">
                {/* Productos */}
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-100">
                  <div className="flex items-center gap-3">
                    <Package className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-xs text-purple-600 font-medium">Productos Vendidos</p>
                      <p className="text-lg font-bold text-purple-900">{totalProductos}</p>
                    </div>
                  </div>
                  <span className="text-xs text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full font-semibold">
                    {tiposProductos} tipo{tiposProductos !== 1 ? 's' : ''}
                  </span>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <p className="text-xs text-green-600 font-medium">Total de Venta</p>
                  </div>
                  <p className="text-xl font-bold text-green-700">
                    {formatCurrency(Number(sale.total))}
                  </p>
                </div>
              </div>

              {/* Footer con botón */}
              <div className="px-4 pb-4">
                <button
                  onClick={() => onViewDetail(sale.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300 font-semibold text-sm group-hover:shadow-md"
                >
                  <Eye className="w-4 h-4" />
                  <span>Ver Detalle Completo</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          {/* Botón Anterior */}
          <button
            onClick={goToPrevPage}
            disabled={currentPage === 1}
            className="flex items-center gap-1 px-3 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-700 disabled:hover:border-gray-300 transition-all duration-200 font-medium text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          {/* Números de página */}
          <div className="flex items-center gap-1">
            {getPageNumbers().map((page, index) => {
              if (page === '...') {
                return (
                  <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-500">
                    ...
                  </span>
                );
              }

              const pageNum = page as number;
              return (
                <button
                  key={pageNum}
                  onClick={() => goToPage(pageNum)}
                  className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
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

          {/* Botón Siguiente */}
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1 px-3 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-700 disabled:hover:border-gray-300 transition-all duration-200 font-medium text-sm"
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};