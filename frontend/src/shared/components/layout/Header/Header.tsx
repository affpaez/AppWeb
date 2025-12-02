import { useState } from "react";
import { Bell, Shield, Menu, LogOut, Store, LogIn } from "lucide-react";
import { DropdownMenu } from "./DropdownMenu";
import { NavLink } from "../../ui/NavLink/NavLink";
import { useNavigation } from "../../../hooks/useNavigation";
import { useAuth } from "../../../../features/auth/hooks/useAuth"; // 👈 importamos el hook

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginMenu, setShowLoginMenu] = useState(false);
  const { menuItems, isActive } = useNavigation();
  const { user, handleLogout, isAuthenticated } = useAuth(); // 👈 usamos las funciones del hook

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleLoginMenu = () => setShowLoginMenu((prev) => !prev);

  return (
    <header className="bg-white border-b border-gray-100 shadow-soft relative backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        {/* Left: Mobile Menu + Logo */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className={`md:hidden p-2 rounded-xl transition-all duration-200 flex-shrink-0 ${
              isMenuOpen
                ? "bg-black text-white shadow-lg scale-95"
                : "text-gray-600 hover:text-white hover:bg-black"
            }`}
            aria-label="Abrir menú"
          >
            <Menu size={22} strokeWidth={2.5} />
          </button>

          {/* Logo actualizado con ícono de tienda */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-black to-gray-800 flex items-center justify-center flex-shrink-0 shadow-lg shadow-black/30">
              <Store size={22} className="text-white" strokeWidth={2.5} />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-white/10 to-transparent" />
            </div>
            <div className="hidden lg:block">
              <span className="font-bold text-gray-900 text-lg tracking-tight">
                Almacén
              </span>
              <p className="text-xs text-gray-500 -mt-0.5">
                Sistema de inventario
              </p>
            </div>
          </div>

          {/* Brand text for mobile */}
          <span className="md:hidden font-bold text-gray-900 text-lg">
            Cerrajería
          </span>
        </div>

        {/* Center: Navigation (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 flex-1 justify-center max-w-2xl mx-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              path={item.path}
              icon={item.icon}
              label={item.label}
              isActive={isActive(item.path)}
              variant="icon"
            />
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-3 relative">
          {/* Notifications */}
          <button
            className="relative p-2.5 rounded-xl text-gray-600 hover:bg-black hover:text-white transition-all duration-200 group"
            aria-label="Notificaciones"
          >
            <Bell
              size={20}
              strokeWidth={2}
              className="group-hover:scale-110 transition-transform"
            />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full animate-pulse">
              <span className="absolute inset-0 rounded-full bg-danger-500 animate-ping opacity-75" />
            </span>
          </button>

          {/* Admin + Login dropdown */}
          <div className="relative">
            <button
              onClick={toggleLoginMenu}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-black hover:text-white transition-all duration-200 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-black to-gray-800 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Shield size={18} className="text-white" strokeWidth={2.5} />
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-sm font-semibold text-gray-900 group-hover:text-white">
                  {user ? user.nombre : "Invitado"}
                </p>
                <p className="text-xs text-gray-500 group-hover:text-gray-300 -mt-0.5">
                  {user ? user.rol : "Sin rol"}
                </p>
              </div>
            </button>

            {/* Dropdown Login */}
            {showLoginMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-50">
                {isAuthenticated() ? (
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left transition-all"
                  >
                    <LogOut size={16} /> Cerrar sesión
                  </button>
                ) : (
                  <button
                    onClick={() => (window.location.href = "/login")}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left transition-all"
                  >
                    <LogIn size={16} /> Iniciar sesión
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Logout Button (Mobile) */}
          {isAuthenticated() ? (
            <button
              onClick={handleLogout}
              className="sm:hidden p-2.5 rounded-xl text-gray-600 hover:text-white hover:bg-black transition-all duration-200"
              aria-label="Cerrar sesión"
            >
              <LogOut size={20} strokeWidth={2} />
            </button>
          ) : (
            <button
              onClick={() => (window.location.href = "/login")}
              className="sm:hidden p-2.5 rounded-xl text-gray-600 hover:text-white hover:bg-black transition-all duration-200"
              aria-label="Iniciar sesión"
            >
              <LogIn size={20} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      {/* Dropdown Menu for Mobile */}
      <DropdownMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </header>
  );
};
