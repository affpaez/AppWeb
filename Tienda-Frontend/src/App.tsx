import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage/ProductDetailPage';
import { CartPage } from './pages/CartPage/CartPage';
import { CartProvider } from './shared/contexts/CartContext.tsx';
import { AuthProvider } from './shared/contexts/AuthContext.tsx';
import { ToastProvider } from './shared/contexts/ToastContext.tsx';

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              {/* Página principal - Catálogo */}
              <Route path="/" element={<CatalogPage />} />
              
              {/* Página de detalle del producto */}
              <Route path="/product/:id" element={<ProductDetailPage />} />
              
              {/* Página del carrito */}
              <Route path="/cart" element={<CartPage />} />
              
              {/* Redireccionar cualquier ruta no encontrada al catálogo */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;

