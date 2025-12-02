import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '../../entities/cart/model/types';
import { useCart } from '../../shared/contexts/CartContext.tsx';

interface CartItemCardProps {
  item: CartItem;
}

export const CartItemCard = ({ item }: CartItemCardProps) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  const handleIncrement = () => {
    if (quantity < product.stock) {
      updateQuantity(product.id, quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(product.id, quantity - 1);
    }
  };

  const precio = typeof product.precio === 'string' ? parseFloat(product.precio) : product.precio;
  const subtotal = precio * quantity;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex gap-4">
        {/* Imagen del producto */}
        <div className="flex-shrink-0 w-24 h-24">
          <img
            src={product.imagen}
            alt={product.nombre}
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        {/* Información del producto */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-2">
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-900 mb-1">
                {product.nombre}
              </h3>
              <p className="text-sm text-gray-600">{product.codigo}</p>
            </div>
            <button
              onClick={() => removeFromCart(product.id)}
              className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
              title="Eliminar del carrito"
            >
              <Trash2 size={18} />
            </button>
          </div>

          {/* Precio y controles */}
          <div className="flex justify-between items-center mt-3">
            <div>
              <p className="text-lg font-bold text-[#8a7e66]">
                ${precio.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500">Precio unitario</p>
            </div>

            {/* Controles de cantidad */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleDecrement}
                disabled={quantity <= 1}
                className="p-1.5 rounded-md border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="text-base font-semibold w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                disabled={quantity >= product.stock}
                className="p-1.5 rounded-md border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Subtotal */}
            <div className="text-right">
              <p className="text-lg font-bold text-gray-900">
                ${subtotal.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500">Subtotal</p>
            </div>
          </div>

          {/* Aviso de stock */}
          {quantity >= product.stock && (
            <p className="text-xs text-orange-600 mt-2">
              Stock máximo disponible: {product.stock}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
