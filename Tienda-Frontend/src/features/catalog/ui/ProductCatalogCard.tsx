import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import type { Product } from '../../../entities/product/model/types';
import { useCart } from '../../../shared/contexts/CartContext.tsx';

interface ProductCatalogCardProps {
  product: Product;
}

export const ProductCatalogCard = ({ product }: ProductCatalogCardProps) => {
  const { addToCart } = useCart();

  const getStockBadge = (stock: number) => {
    if (stock > 100) return { text: 'Alto Stock', color: 'bg-green-100 text-green-700' };
    if (stock > 50) return { text: 'Disponible', color: 'bg-blue-100 text-blue-700' };
    if (stock > 20) return { text: 'Stock Medio', color: 'bg-yellow-100 text-yellow-700' };
    return { text: 'Últimas', color: 'bg-red-100 text-red-700' };
  };

  const stockBadge = getStockBadge(product.stock);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Evitar que el Link se active
    addToCart(product, 1);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col">
      <Link to={`/product/${product.id}`} className="flex-1">
        {/* Image Container - más pequeña */}
      <div className="relative h-40 bg-gray-50 overflow-hidden">
        {/* Badge Superior - más pequeño */}
        <div className="absolute top-2 right-2 z-10">
          <div className="bg-[#8a7e66] text-white px-2 py-1 rounded text-[10px] font-semibold shadow-sm">
            {product.categoria}
          </div>
        </div>
        
        {/* Stock Badge - más pequeño */}
        <div className="absolute bottom-2 left-2 z-10">
          <div className={`${stockBadge.color} px-2 py-1 rounded text-[10px] font-semibold`}>
            {stockBadge.text}
          </div>
        </div>

        {/* Image */}
        <img
          src={product.imagen}
          alt={product.nombre}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content - más compacto */}
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 text-sm mb-1.5 line-clamp-2 group-hover:text-[#8a7e66] transition-colors min-h-[2.5rem]">
          {product.nombre}
        </h3>
        
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-xl font-bold text-gray-900">
            ${product.precio.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-[10px] text-gray-500">MXN</span>
        </div>
      </div>
      </Link>

      {/* Botón Agregar al Carrito */}
      <div className="p-3 pt-0">
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full bg-[#8a7e66] hover:bg-[#a79b83] text-white py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ShoppingCart size={18} />
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
};
