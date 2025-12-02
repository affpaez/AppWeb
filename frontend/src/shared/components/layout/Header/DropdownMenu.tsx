import { NavLink } from '../../ui/NavLink/NavLink';
import { useNavigation } from '../../../hooks/useNavigation';
import { LogOut } from 'lucide-react';
import { cn } from '../../../utils/cn';

interface DropdownMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DropdownMenu = ({ isOpen, onClose }: DropdownMenuProps) => {
  const { menuItems, isActive, handleLogout } = useNavigation();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay invisible para cerrar al hacer click fuera */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Dropdown Menu */}
      <div className={cn(
        'absolute top-full left-4 mt-2 z-50',
        'w-52 bg-white rounded-lg shadow-xl border border-gray-200',
        'animate-fadeIn',
        'overflow-hidden'
      )}>
        {/* Header del dropdown - más compacto */}
        <div className="bg-gray-50 px-3 py-2 border-b border-gray-200">
          <p className="text-xs font-semibold text-gray-700">Navegación</p>
        </div>

        {/* Menu Items */}
        <nav className="py-1">
          <ul className="space-y-0.5 px-1.5">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                path={item.path}
                icon={item.icon}
                label={item.label}
                isActive={isActive(item.path)}
                onClick={onClose}
                variant="mobile"
              />
            ))}
          </ul>
        </nav>

        
        <div className="border-t border-gray-200 my-1" />

        
        <div className="px-1.5 pb-1.5">
          <button
            onClick={() => {
              handleLogout();
              onClose();
            }}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={16} />
            <span className="font-medium text-xs">Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </>
  );
};