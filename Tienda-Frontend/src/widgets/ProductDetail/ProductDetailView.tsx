import { useState } from 'react';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import type { Product } from '../../entities/product/model/types';
import { useCart } from '../../shared/contexts/CartContext.tsx';

interface ProductDetailViewProps {
  product: Product;
}

export const ProductDetailView = ({ product }: ProductDetailViewProps) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1); // Resetear cantidad después de agregar
  };

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        {/* Image Section */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md">
            <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
              <img
                src={product.imagen}
                alt={product.nombre}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.nombre}
            </h1>
            
            <div className="bg-[#bed6c7] border-l-4 border-[#8a7e66] p-4 mb-4 rounded-r">
              <p className="text-gray-700 leading-relaxed text-sm">
                <span className="font-semibold text-gray-900">Descripción:</span>{' '}
                {product.descripcion}
              </p>
            </div>

            <div className="mb-6">
              <p className="text-4xl font-bold text-gray-900 mb-1">
                ${product.precio.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-xl text-gray-600">MXN</span>
              </p>
              <p className="text-xs text-gray-500">Precio por unidad</p>
            </div>

            {/* Selector de cantidad */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cantidad:
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    className="p-3 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Minus size={20} />
                  </button>
                  <span className="text-lg font-semibold px-6 min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    disabled={quantity >= product.stock}
                    className="p-3 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <span className="text-sm text-gray-600">
                  {product.stock} disponibles
                </span>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full sm:w-auto min-w-[200px] bg-[#8a7e66] hover:bg-[#a79b83] text-white px-6 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              Agregar al Carrito
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-auto pt-4 border-t border-gray-200">
            <h3 className="text-base font-bold text-gray-900 mb-3">Información del Producto</h3>
            <div className="space-y-2">
              <div className="flex justify-between py-1.5 border-b border-gray-100 text-sm">
                <span className="text-gray-600 font-medium">Código:</span>
                <span className="text-gray-900 font-semibold">{product.codigo}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-100 text-sm">
                <span className="text-gray-600 font-medium">Categoría:</span>
                <span className="inline-block px-2 py-1 bg-[#bed6c7] text-[#8a7e66] rounded text-xs font-semibold">
                  {product.categoria}
                </span>
              </div>
              <div className="flex justify-between py-1.5 text-sm">
                <span className="text-gray-600 font-medium">Stock disponible:</span>
                <span className="text-green-600 font-semibold">{product.stock} unidades</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
