import type { Product } from '../../entities/product/model/types';
import { ProductCatalogCard } from '../../features/catalog/ui/ProductCatalogCard';

interface CatalogGridProps {
  products: Product[];
}

export const CatalogGrid = ({ products }: CatalogGridProps) => {
  if (products.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <p className="text-gray-500 text-base">No se encontraron productos</p>
        <p className="text-gray-400 text-sm mt-2">Intenta con otra categoría o búsqueda</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCatalogCard key={product.id} product={product} />
      ))}
    </div>
  );
};
