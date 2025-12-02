import { useState, useMemo } from 'react';
import { X, Plus, Minus, Trash2, Search, ShoppingCart, AlertCircle } from 'lucide-react';
import { isAxiosError } from 'axios';
import type { Product } from '../../products/types';
import { formatCurrency } from '../types';
import { createSale } from '../api/salesApi';

interface CartItem {
  producto: Product;
  cantidad: number;
}

interface CreateSaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSuccess: () => void;
}

export const CreateSaleModal = ({ isOpen, onClose, products, onSuccess }: CreateSaleModalProps) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availableProducts = useMemo(() => {
    return products.filter(p => p.activo && p.stock > 0);
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return availableProducts;
    
    const query = searchQuery.toLowerCase();
    return availableProducts.filter(p => 
      p.nombre.toLowerCase().includes(query) ||
      p.codigo.toLowerCase().includes(query)
    );
  }, [availableProducts, searchQuery]);

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.producto.precio * item.cantidad), 0);
  }, [cart]);

  const addToCart = (producto: Product) => {
    const existingItem = cart.find(item => item.producto.id === producto.id);
    
    if (existingItem) {
      if (existingItem.cantidad < producto.stock) {
        setCart(cart.map(item =>
          item.producto.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        ));
      }
    } else {
      setCart([...cart, { producto, cantidad: 1 }]);
    }
  };

  const updateQuantity = (productoId: number, cantidad: number) => {
    const item = cart.find(i => i.producto.id === productoId);
    if (!item) return;

    if (cantidad <= 0) {
      removeFromCart(productoId);
      return;
    }

    if (cantidad > item.producto.stock) {
      cantidad = item.producto.stock;
    }

    setCart(cart.map(item =>
      item.producto.id === productoId
        ? { ...item, cantidad }
        : item
    ));
  };

  const removeFromCart = (productoId: number) => {
    setCart(cart.filter(item => item.producto.id !== productoId));
  };

  const handleSubmit = async () => {
    if (cart.length === 0) {
      setError('Debes agregar al menos un producto');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const ventaData = {
        productos: cart.map(item => ({
          productoId: item.producto.id,
          cantidad: item.cantidad,
        })),
      };

      await createSale(ventaData);
      
      setCart([]);
      setSearchQuery('');
      onSuccess();
      onClose();
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al crear la venta'
        : 'Error al crear la venta';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setCart([]);
      setSearchQuery('');
      setError(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-gray-200">
          {/* Header */}
          <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-900 rounded-xl">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Nueva Venta
                </h2>
                <p className="text-sm text-gray-600">
                  Selecciona productos y cantidades
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              disabled={isSubmitting}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all duration-200 disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Lista de productos */}
              <div className="lg:col-span-2 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Buscar productos
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Buscar por nombre o código..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>No hay productos disponibles</p>
                    </div>
                  ) : (
                    filteredProducts.map(producto => {
                      const inCart = cart.find(item => item.producto.id === producto.id);
                      const cantidadEnCarrito = inCart?.cantidad || 0;
                      const stockDisponible = producto.stock - cantidadEnCarrito;

                      return (
                        <div
                          key={producto.id}
                          className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-all duration-200 group"
                        >
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{producto.nombre}</h4>
                            <p className="text-sm text-gray-600">
                              {producto.codigo} • Stock: {producto.stock}
                              {cantidadEnCarrito > 0 && ` (${stockDisponible} disponibles)`}
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-semibold text-gray-900">
                              {formatCurrency(producto.precio)}
                            </span>
                            <button
                              onClick={() => addToCart(producto)}
                              disabled={stockDisponible === 0}
                              className="p-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                            >
                              <Plus className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Carrito */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl p-4 sticky top-0 border border-gray-200 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Carrito ({cart.length})
                  </h3>

                  {cart.length === 0 ? (
                    <p className="text-gray-500 text-sm text-center py-8">
                      El carrito está vacío
                    </p>
                  ) : (
                    <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                      {cart.map(item => (
                        <div
                          key={item.producto.id}
                          className="bg-gray-50 p-3 rounded-lg border border-gray-200"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex-1 pr-2">
                              <h4 className="text-sm font-medium text-gray-900">
                                {item.producto.nombre}
                              </h4>
                              <p className="text-xs text-gray-600">
                                {formatCurrency(item.producto.precio)} c/u
                              </p>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.producto.id)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => updateQuantity(item.producto.id, item.cantidad - 1)}
                                className="p-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <input
                                type="number"
                                value={item.cantidad}
                                onChange={(e) => updateQuantity(item.producto.id, parseInt(e.target.value) || 0)}
                                className="w-16 text-center bg-white border border-gray-300 rounded py-1 text-gray-900"
                                min="1"
                                max={item.producto.stock}
                              />
                              <button
                                onClick={() => updateQuantity(item.producto.id, item.cantidad + 1)}
                                disabled={item.cantidad >= item.producto.stock}
                                className="p-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors disabled:opacity-50"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                            <span className="font-semibold text-gray-900">
                              {formatCurrency(item.producto.precio * item.cantidad)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Total */}
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-gray-900">Total:</span>
                      <span className="text-xl font-bold text-green-600">
                        {formatCurrency(total)}
                      </span>
                    </div>

                    {error && (
                      <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-700">{error}</p>
                      </div>
                    )}

                    <button
                      onClick={handleSubmit}
                      disabled={cart.length === 0 || isSubmitting}
                      className="w-full py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                    >
                      {isSubmitting ? 'Procesando...' : 'Confirmar Venta'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};