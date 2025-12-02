import { useState, useEffect } from 'react';
import { CatalogHeader } from '../../widgets/CatalogHeader/CatalogHeader';
import { CatalogSidebar } from '../../widgets/CatalogSidebar/CatalogSidebar';
import { CatalogGrid } from '../../widgets/CatalogGrid/CatalogGrid';
import { AuthModal } from '../../features/auth/AuthModal';
import { productService } from '../../shared/services/productService';
import { useAuth } from '../../shared/contexts/AuthContext.tsx';
import type { Product } from '../../entities/product/model/types';

export const CatalogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { userEmail, userName, login, logout } = useAuth();

  // Cargar productos del backend al montar el componente
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productService.getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error('Error al cargar productos:', err);
        setError('No se pudieron cargar los productos. Verifica que el servidor esté funcionando.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = !selectedCategory || product.categoria === selectedCategory;
    const matchesSearch = !searchQuery || 
      product.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.descripcion.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.codigo.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch && product.estado === 'activo';
  });

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <CatalogHeader 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        userEmail={userEmail}
        userName={userName}
        onLoginClick={() => setShowAuthModal(true)}
        onLogout={logout}
      />
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <CatalogSidebar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            products={products}
          />
          
          <div className="flex-1">
            <div className="mb-4">
              <h1 className="text-2xl font-bold text-gray-800 mb-1">
                {selectedCategory || 'Todos los Productos'}
              </h1>
              <p className="text-sm text-gray-600">
                Mostrando {filteredProducts.length} productos
              </p>
            </div>
            
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                <p className="mt-4 text-gray-600">Cargando productos...</p>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <p className="text-red-800 font-medium mb-2">⚠️ Error al cargar productos</p>
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            ) : (
              <CatalogGrid products={filteredProducts} />
            )}
          </div>
        </div>
      </div>

      {/* Modal de Autenticación */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={(token, email, name) => {
          login(token, email, name);
          setShowAuthModal(false);
        }}
      />
    </div>
  );
};
