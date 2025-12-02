// src/features/products/components/ProductsTabContent.tsx
import { Package } from 'lucide-react';
import { ProductCard } from './ProductCard';
import type { Product } from '../types';

interface ProductsTabContentProps {
  searchQuery: string;
  viewMode: 'grid' | 'list';
  products: Product[];
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  criticalThreshold?: number;
  lowThreshold?: number;
  minProfitMargin?: number;
}

export const ProductsTabContent = ({
  searchQuery,
  viewMode,
  products,
  onEdit,
  onDelete,
  criticalThreshold = 5,
  lowThreshold = 10,
  minProfitMargin = 20,
}: ProductsTabContentProps) => {
  // Filtrar productos según búsqueda
  const filteredProducts = products.filter((product) => {
    const search = searchQuery.toLowerCase();
    return (
      product.nombre.toLowerCase().includes(search) ||
      product.codigo.toLowerCase().includes(search) ||
      product.categoria.nombre.toLowerCase().includes(search)
    );
  });

  if (filteredProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gray-100 border-2 border-gray-200 flex items-center justify-center">
          <Package size={40} className="text-gray-400" strokeWidth={2} />
        </div>
        <h3 className="text-lg font-black text-gray-900 mb-2">
          {searchQuery ? 'No se encontraron productos' : 'No hay productos'}
        </h3>
        <p className="text-gray-600 text-center max-w-md">
          {searchQuery
            ? 'Intenta con otros términos de búsqueda'
            : 'Comienza agregando tu primer producto usando el botón "Nuevo Producto"'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Contador de resultados */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600 font-medium">
          {searchQuery && (
            <>
              <span className="font-black text-gray-900">{filteredProducts.length}</span> resultado
              {filteredProducts.length !== 1 ? 's' : ''} para "{searchQuery}"
            </>
          )}
          {!searchQuery && (
            <>
              <span className="font-black text-gray-900">{products.length}</span> producto
              {products.length !== 1 ? 's' : ''} registrado{products.length !== 1 ? 's' : ''}
            </>
          )}
        </p>
      </div>

      {/* Grid/List de productos */}
      <div
        className={`
          ${
            viewMode === 'grid'
              ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3'
              : 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3'
          }
        `}
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            viewMode={viewMode}
            onEdit={onEdit}
            onDelete={onDelete}
            criticalThreshold={criticalThreshold}
            lowThreshold={lowThreshold}
            minProfitMargin={minProfitMargin}
          />
        ))}
      </div>
    </div>
  );
};