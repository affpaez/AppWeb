import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { CatalogHeader } from '../../widgets/CatalogHeader/CatalogHeader';
import { CartItemCard } from '../../widgets/CartItem/CartItemCard';
import { useCart } from '../../shared/contexts/CartContext.tsx';
import { useAuth } from '../../shared/contexts/AuthContext.tsx';
import { useToast } from '../../shared/contexts/ToastContext.tsx';
import { AuthModal } from '../../features/auth/AuthModal';
import { ventasService } from '../../shared/services/ventasService';

export const CartPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { cart, clearCart } = useCart();
  const { userEmail, userName, userToken, login, logout } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleCheckout = () => {
    // Si no hay token, mostrar modal de login
    if (!userToken) {
      setShowAuthModal(true);
      return;
    }

    // Si ya está autenticado, proceder con la compra
    processPurchase(userToken);
  };

  const handleLoginSuccess = (token: string, email: string, name: string) => {
    login(token, email, name);
    setShowAuthModal(false);
    // Procesar compra inmediatamente después de login
    processPurchase(token);
  };

  const processPurchase = async (token: string) => {
    setIsProcessing(true);
    setError(null);

    try {
      console.log('💳 Procesando compra...');

      // Preparar productos para la venta
      const productos = cart.items.map(item => ({
        productoId: parseInt(item.product.id),
        cantidad: item.quantity,
      }));
      console.log('📦 Productos:', productos);

      // Crear la venta
      const venta = await ventasService.crearVenta(productos, token);
      console.log('✅ Venta creada:', venta);

      // Limpiar carrito
      clearCart();

      // Asegurar que total sea un número
      const totalVenta = typeof venta.total === 'string' ? parseFloat(venta.total) : venta.total;

      // Mostrar notificación de éxito
      showSuccess(`¡Compra realizada con éxito! Total: $${totalVenta.toFixed(2)} - ID: ${venta.id}`);
      
      // Redirigir después de un breve delay
      setTimeout(() => {
        navigate('/');
      }, 1000);
    } catch (err: any) {
      console.error('❌ Error en checkout:', err);
      const errorMessage = err.message || 'Error al procesar la compra. Por favor intenta de nuevo.';
      setError(errorMessage);
      showError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.items.length === 0) {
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
        
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Tu carrito está vacío
            </h2>
            <p className="text-gray-600 mb-6">
              Agrega productos al carrito para realizar una compra
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#8a7e66] hover:bg-[#a79b83] text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              <ArrowLeft size={20} />
              Ir al catálogo
            </Link>
          </div>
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
        {/* Breadcrumb */}
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-[#8a7e66] hover:text-[#a79b83] font-medium mb-4 transition-colors"
        >
          <ArrowLeft size={18} />
          Continuar comprando
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Lista de productos */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-4 mb-4">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">
                  Carrito de Compras
                </h1>
                <button
                  onClick={clearCart}
                  className="text-sm text-red-600 hover:text-red-800 font-medium transition-colors"
                >
                  Vaciar carrito
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {cart.itemCount} {cart.itemCount === 1 ? 'producto' : 'productos'}
              </p>
            </div>

            <div className="space-y-3">
              {cart.items.map((item) => (
                <CartItemCard key={item.product.id} item={item} />
              ))}
            </div>
          </div>

          {/* Resumen del pedido */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Resumen del Pedido
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Productos ({cart.itemCount})</span>
                  <span>${cart.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Envío</span>
                  <span className="text-green-600 font-medium">Gratis</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span className="text-[#8a7e66]">${cart.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Mensaje de Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-3">
                  {error}
                </div>
              )}

              <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full bg-[#8a7e66] hover:bg-[#a79b83] text-white py-3 rounded-lg font-semibold transition-colors mb-3 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Procesando...</span>
                  </>
                ) : (
                  'Proceder al Pago'
                )}
              </button>

              <Link
                to="/"
                className="block text-center text-[#8a7e66] hover:text-[#a79b83] font-medium text-sm transition-colors"
              >
                Continuar comprando
              </Link>

              {/* Información adicional */}
              <div className="mt-6 pt-6 border-t text-sm text-gray-600 space-y-2">
                <p className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Envío gratis en compras mayores a $500
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Garantía de satisfacción
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Pago seguro
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Autenticación */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};
