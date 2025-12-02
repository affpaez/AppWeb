import { useEffect, useState } from 'react';
import { X, User, Calendar, Package, Loader2, TrendingUp, DollarSign } from 'lucide-react';
import { isAxiosError } from 'axios';
import type { Venta, SaleDetailModalProps } from '../types';
import { formatDate, formatCurrency, getCostoTotal, getGananciaVenta, getMargenGanancia, formatPercentage } from '../types';
import { getSaleById } from '../api/salesApi';

export const SaleDetailModal = ({ isOpen, onClose, saleId }: SaleDetailModalProps) => {
  const [sale, setSale] = useState<Venta | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && saleId) {
      fetchSaleDetail();
    }
  }, [isOpen, saleId]);

  const fetchSaleDetail = async () => {
    if (!saleId) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const data = await getSaleById(saleId);
      setSale(data);
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al cargar el detalle de la venta'
        : 'Error al cargar el detalle de la venta';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
            <h2 className="text-xl font-bold text-gray-900">
              Detalle de Venta #{saleId}
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 bg-white">
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-gray-900 animate-spin" />
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {sale && !isLoading && !error && (
              <div className="space-y-6">
                {/* Información general */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-2 text-gray-900 mb-2">
                      <User className="w-4 h-4" />
                      <span className="text-sm font-medium">Cliente</span>
                    </div>
                    <p className="text-gray-900 font-semibold">{sale.usuario.name}</p>
                    <p className="text-sm text-gray-600">{sale.usuario.email}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-2 text-gray-900 mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">Fecha</span>
                    </div>
                    <p className="text-gray-900 font-semibold">
                      {formatDate(sale.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Productos */}
                <div>
                  <div className="flex items-center gap-2 text-gray-900 mb-3">
                    <Package className="w-5 h-5" />
                    <h3 className="text-lg font-bold">Productos</h3>
                  </div>

                  <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase">
                              Producto
                            </th>
                            <th className="px-4 py-3 text-center text-xs font-medium text-gray-900 uppercase">
                              Cant.
                            </th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-900 uppercase">
                              Costo Unit.
                            </th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-900 uppercase">
                              Precio Unit.
                            </th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-900 uppercase">
                              Subtotal
                            </th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-900 uppercase">
                              Ganancia
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {sale.detalles.map((detalle) => {
                            const costoTotal = detalle.producto.costo * detalle.cantidad;
                            const ganancia = Number(detalle.subtotal) - costoTotal;
                            
                            return (
                              <tr key={detalle.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3">
                                  <div>
                                    <p className="text-sm font-medium text-gray-900">
                                      {detalle.producto.nombre}
                                    </p>
                                    <p className="text-xs text-gray-600">
                                      Código: {detalle.producto.codigo}
                                    </p>
                                  </div>
                                </td>
                                <td className="px-4 py-3 text-center">
                                  <span className="text-sm text-gray-900 font-medium">
                                    {detalle.cantidad}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <span className="text-sm text-red-600">
                                    {formatCurrency(detalle.producto.costo)}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <span className="text-sm text-gray-900">
                                    {formatCurrency(Number(detalle.precioUnitario))}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <span className="text-sm font-medium text-blue-600">
                                    {formatCurrency(Number(detalle.subtotal))}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <span className={`text-sm font-bold ${ganancia >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {formatCurrency(ganancia)}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Resumen financiero */}
                <div className="border-t border-gray-200 pt-4 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Total Venta */}
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-medium text-gray-700">Total Venta</span>
                      </div>
                      <p className="text-2xl font-bold text-blue-600">
                        {formatCurrency(Number(sale.total))}
                      </p>
                    </div>

                    {/* Costo Total */}
                    <div className="bg-red-50 p-4 rounded-xl border border-red-200">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-red-600" />
                        <span className="text-xs font-medium text-gray-700">Costo Total</span>
                      </div>
                      <p className="text-2xl font-bold text-red-600">
                        {formatCurrency(getCostoTotal(sale.detalles))}
                      </p>
                    </div>

                    {/* Ganancia Neta */}
                    <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="text-xs font-medium text-gray-700">Ganancia Neta</span>
                      </div>
                      <div className="flex flex-col">
                        <p className="text-2xl font-bold text-green-600">
                          {formatCurrency(getGananciaVenta(sale))}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          Margen: {formatPercentage(getMargenGanancia(sale))}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-4 flex justify-end rounded-b-2xl bg-white">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-all duration-200 font-medium"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};