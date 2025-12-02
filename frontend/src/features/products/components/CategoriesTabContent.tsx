// src/features/products/components/CategoriesTabContent.tsx
import { FolderOpen, Package, ChevronRight, Trash2, Plus } from 'lucide-react';
import { ProductCard } from './ProductCard';
import type { Product, Categoria } from '../types';

interface CategoriesTabContentProps {
  onSelectCategory: (category: string) => void;
  selectedCategory?: string | null;
  viewMode?: 'grid' | 'list';
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  onDeleteCategory?: (categoryId: number) => void;
  onCreateProduct?: (preselectedCategory?: string) => void;
  products: Product[];
  categories: Categoria[];
  criticalThreshold?: number;
  lowThreshold?: number;
  minProfitMargin?: number; // ✅ AGREGADO
}

interface CategoryData {
  id: number;
  nombre: string;
  descripcion?: string;
  count: number;
  products: Product[];
}

export const CategoriesTabContent = ({ 
  onSelectCategory, 
  selectedCategory,
  onDeleteCategory,
  onCreateProduct,
  viewMode = 'grid',
  onEdit,
  onDelete,
  products,
  categories,
  criticalThreshold = 5,
  lowThreshold = 10,
  minProfitMargin = 20 // ✅ AGREGADO con default
}: CategoriesTabContentProps) => {
  
  // Crear mapa con TODAS las categorías (incluso sin productos)
  const categoryMap = categories.reduce<Record<string, CategoryData>>((acc, category) => {
    acc[category.nombre] = {
      id: category.id,
      nombre: category.nombre,
      descripcion: category.descripcion,
      count: 0,
      products: []
    };
    return acc;
  }, {});

  // Agregar productos a sus categorías correspondientes
  products.forEach(product => {
    const categoryName = product.categoria.nombre;
    if (categoryMap[categoryName]) {
      categoryMap[categoryName].count++;
      categoryMap[categoryName].products.push(product);
    }
  });

  // Convertir a array (ahora incluye categorías vacías)
  const categoryList = Object.values(categoryMap);

  // Paleta de colores SUTILES tipo Dashboard
  const categoryColors = [
    'from-gray-700 to-gray-900',
    'from-blue-600 to-blue-700',
    'from-purple-600 to-purple-700',
    'from-green-600 to-green-700',
    'from-gray-800 to-black',
    'from-indigo-600 to-indigo-700',
    'from-gray-600 to-gray-800',
    'from-teal-600 to-teal-700',
  ];

  // Si hay una categoría seleccionada, mostrar sus productos
  if (selectedCategory) {
    const categoryData = categoryMap[selectedCategory];
    
    if (!categoryData) {
      return (
        <div className="text-center py-12">
          <p className="text-gray-500">Categoría no encontrada</p>
        </div>
      );
    }

    // Mostrar mensaje si la categoría está vacía
    if (categoryData.count === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gray-100 border-2 border-gray-200 flex items-center justify-center">
            <Package size={40} className="text-gray-400" strokeWidth={2} />
          </div>
          <h3 className="text-lg font-black text-gray-900 mb-2">
            Sin productos en esta categoría
          </h3>
          <p className="text-gray-600 text-center max-w-md mb-6">
            La categoría <span className="font-bold text-gray-900">"{selectedCategory}"</span> no tiene productos asignados todavía. 
          </p>
          
          {onCreateProduct && (
            <button
              onClick={() => onCreateProduct(selectedCategory)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-br from-black to-gray-900 text-white rounded-xl hover:from-gray-900 hover:to-gray-800 transition-all duration-200 font-black shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Plus size={20} strokeWidth={2.5} />
              Crear producto en esta categoría
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {/* Header con contador */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600 font-medium">
            <span className="font-black text-gray-900">{categoryData.count}</span> producto{categoryData.count !== 1 ? 's' : ''} en esta categoría
          </p>
        </div>

        {/* Grid de productos */}
        <div className={`
          ${viewMode === 'grid' 
            ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3' 
            : 'space-y-3'
          }
        `}>
          {categoryData.products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              viewMode={viewMode}
              onEdit={onEdit}
              onDelete={onDelete}
              criticalThreshold={criticalThreshold}
              lowThreshold={lowThreshold}
              minProfitMargin={minProfitMargin} // ✅ PASAR AQUÍ
            />
          ))}
        </div>
      </div>
    );
  }

  // Mensaje si no hay categorías
  if (categoryList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gray-100 border-2 border-gray-200 flex items-center justify-center">
          <FolderOpen size={40} className="text-gray-400" strokeWidth={2} />
        </div>
        <h3 className="text-lg font-black text-gray-900 mb-2">
          No hay categorías
        </h3>
        <p className="text-gray-600 text-center max-w-md">
          Comienza creando tu primera categoría para organizar tus productos.
        </p>
      </div>
    );
  }

  // Vista de grid de categorías
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-black text-gray-900 mb-2">
          Categorías de Productos
        </h3>
        <p className="text-sm text-gray-600 font-medium">
          Selecciona una categoría para ver sus productos
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categoryList.map((category, index) => {
          const colorClass = categoryColors[index % categoryColors.length];
          
          return (
            <div
              key={category.id}
              onClick={() => onSelectCategory(category.nombre)}
              className="group relative bg-white rounded-xl border-2 border-gray-200 p-5 text-left transition-all duration-300 hover:border-gray-900 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
            >
              {onDeleteCategory && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCategory(category.id);
                  }}
                  className="absolute top-3 right-3 p-1.5 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110 z-10 border-2 border-red-200"
                  title="Eliminar categoría"
                >
                  <Trash2 size={14} strokeWidth={2.5} />
                </button>
              )}
              
              <div className={`
                w-14 h-14 rounded-xl bg-gradient-to-br ${colorClass} 
                flex items-center justify-center mb-4
                transition-transform duration-300 group-hover:scale-110 shadow-lg
              `}>
                <FolderOpen size={28} className="text-white" strokeWidth={2} />
              </div>

              <div className="mb-3">
                <h4 className="text-base font-black text-gray-900 mb-1 group-hover:text-gray-900 transition-colors">
                  {category.nombre}
                </h4>
                {category.descripcion && (
                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                    {category.descripcion}
                  </p>
                )}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Package size={14} strokeWidth={2} />
                  <span className="font-bold">
                    {category.count === 0 
                      ? 'Sin productos' 
                      : `${category.count} producto${category.count !== 1 ? 's' : ''}`
                    }
                  </span>
                </div>
              </div>

              {category.count > 0 && (
                <div className="mb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {category.products.slice(0, 3).map((product: Product) => (
                      <span
                        key={product.id}
                        className="px-2 py-1 text-[10px] font-bold bg-gray-100 text-gray-700 rounded-md border border-gray-200"
                      >
                        {product.nombre.length > 14 ? `${product.nombre.substring(0, 14)}...` : product.nombre}
                      </span>
                    ))}
                    {category.count > 3 && (
                      <span className="px-2 py-1 text-[10px] bg-gray-900 text-white rounded-md font-black border border-gray-900">
                        +{category.count - 3} más
                      </span>
                    )}
                  </div>
                </div>
              )}

              {category.count === 0 && (
                <div className="mb-3">
                  <div className="px-3 py-2 bg-gray-50 rounded-lg border-2 border-gray-200">
                    <p className="text-[11px] text-gray-500 text-center font-medium">
                      Categoría vacía
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t-2 border-gray-200">
                <span className="text-sm font-black text-gray-900">
                  {category.count === 0 ? 'Ver categoría' : 'Ver productos'}
                </span>
                <ChevronRight 
                  size={16} 
                  strokeWidth={2.5}
                  className="text-gray-900 transform transition-transform group-hover:translate-x-1" 
                />
              </div>

              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-gray-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          );
        })}
      </div>
    </div>
  );
};