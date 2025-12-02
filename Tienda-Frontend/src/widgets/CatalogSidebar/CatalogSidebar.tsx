import { cn } from '../../shared/lib/cn';
import type { Product } from '../../entities/product/model/types';

interface CatalogSidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  products: Product[];
}

export const CatalogSidebar = ({ selectedCategory, onCategoryChange, products }: CatalogSidebarProps) => {
  // Obtener categorías únicas de los productos
  const categories = [...new Set(products.map(p => p.categoria))];

  return (
    <aside className="w-full lg:w-56 flex-shrink-0">
      <div className="bg-[#3d4d5c] rounded-lg shadow-md p-3 lg:sticky lg:top-20">
        <h2 className="text-base font-semibold text-white mb-3 px-2">
          Categorías
        </h2>
        
        <nav className="space-y-1">
          <button
            onClick={() => onCategoryChange('')}
            className={cn(
              'w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2',
              !selectedCategory 
                ? 'bg-[#8a7e66] text-white' 
                : 'text-gray-300 hover:bg-[#4a5a6a]'
            )}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Todos los Productos
          </button>
          
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={cn(
                'w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-all duration-200',
                selectedCategory === category 
                  ? 'bg-[#8a7e66] text-white' 
                  : 'text-gray-300 hover:bg-[#4a5a6a]'
              )}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};
