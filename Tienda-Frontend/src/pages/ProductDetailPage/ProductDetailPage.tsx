import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProductDetailView } from '../../widgets/ProductDetail/ProductDetailView';
import { CatalogHeader } from '../../widgets/CatalogHeader/CatalogHeader';
import { AuthModal } from '../../features/auth/AuthModal';
import { useState, useEffect } from 'react';
import { productService } from '../../shared/services/productService';
import { useAuth } from '../../shared/contexts/AuthContext.tsx';
import type { Product } from '../../entities/product/model/types';

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { userEmail, userName, login, logout } = useAuth();

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err) {
        console.error('Error al cargar producto:', err);
        setError('No se pudo cargar el producto');
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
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
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Cargando producto...</p>
        </div>
      </div>
    );
  }

  if (!product || error) {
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
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Producto no encontrado
          </h1>
          <p className="text-gray-600 mb-6 text-sm">
            El producto que buscas no existe o ha sido eliminado.
          </p>
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-[#8a7e66] hover:text-[#a79b83] font-medium transition-colors"
          >
            <ArrowLeft size={18} />
            Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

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
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-[#8a7e66] hover:text-[#a79b83] font-medium mb-4 transition-colors"
        >
          <ArrowLeft size={18} />
          Volver al catálogo
        </Link>

        <ProductDetailView product={product} />
      </div>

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
