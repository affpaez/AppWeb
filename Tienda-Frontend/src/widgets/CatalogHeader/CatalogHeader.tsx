import { ShoppingCart, User, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../shared/contexts/CartContext.tsx';

interface CatalogHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  userEmail?: string | null;
  userName?: string | null;
  onLoginClick?: () => void;
  onLogout?: () => void;
}

export const CatalogHeader = ({ 
  searchQuery, 
  onSearchChange, 
  userEmail,
  userName, 
  onLoginClick,
  onLogout 
}: CatalogHeaderProps) => {
  const { cart } = useCart();

  return (
    <header className="bg-[#3d4d5c] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img 
              src="/logo-cerrajeria.png" 
              alt="Cerrajería" 
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full px-4 py-2 pr-24 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8a7e66] bg-white shadow-sm"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#8a7e66] hover:bg-[#a79b83] text-white px-5 py-1 rounded-md font-medium transition-colors">
                Buscar
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link 
              to="/cart"
              className="relative p-2 hover:bg-[#4a5a6a] rounded-lg transition-colors"
            >
              <ShoppingCart size={20} />
              {cart.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold min-w-[16px] h-4 rounded-full flex items-center justify-center text-[10px] px-1">
                  {cart.itemCount}
                </span>
              )}
              <span className="sr-only">Carrito</span>
            </Link>

            {/* User Section */}
            {userEmail ? (
              // Usuario logueado
              <div className="flex items-center gap-2 bg-[#4a5a6a] px-3 py-1.5 rounded-lg">
                <div className="w-8 h-8 bg-[#8a7e66] rounded-full overflow-hidden shadow-md flex items-center justify-center flex-shrink-0">
                  <User size={18} className="text-white" />
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="text-xs text-gray-300">Bienvenido</span>
                  <span className="text-sm font-medium truncate max-w-[120px]">{userName || userEmail}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="ml-2 p-1.5 hover:bg-[#5a6a7a] rounded transition-colors"
                  title="Cerrar sesión"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              // Usuario no logueado
              <button
                onClick={onLoginClick}
                className="flex items-center gap-2 bg-[#8a7e66] hover:bg-[#a79b83] px-4 py-2 rounded-lg transition-colors"
              >
                <User size={18} />
                <span className="hidden sm:block text-sm font-medium">Iniciar Sesión</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
