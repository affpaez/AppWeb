import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { useState, useEffect } from 'react';

interface NavLinkProps {
  path: string;
  icon: LucideIcon;
  label: string;
  isActive: boolean;
  onClick?: () => void;
  variant?: 'mobile' | 'icon';
}

export const NavLink = ({ 
  path, 
  icon: Icon, 
  label, 
  isActive, 
  onClick,
  variant = 'mobile'
}: NavLinkProps) => {
  const [showLabel, setShowLabel] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  
  // Variante para iconos expandibles con hover
  if (variant === 'icon') {
    const handleMouseEnter = () => {
      const timeout = setTimeout(() => {
        setShowLabel(true);
      }, 600);
      setHoverTimeout(timeout);
    };

    const handleMouseLeave = () => {
      if (hoverTimeout) clearTimeout(hoverTimeout);
      setShowLabel(false);
    };

    useEffect(() => {
      return () => {
        if (hoverTimeout) clearTimeout(hoverTimeout);
      };
    }, [hoverTimeout]);

    return (
      <Link
        to={path}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(
          'relative flex items-center gap-2 rounded-lg transition-all duration-500 overflow-hidden',
          isActive 
            ? 'bg-black text-white shadow-md' // Activo: fondo negro, texto blanco
            : 'text-gray-700 hover:bg-black hover:text-white' // Hover: fondo negro, iconos blancos
        )}
      >
        {/* Contenedor del icono */}
        <div className="p-3 flex items-center justify-center">
          <Icon size={20} className="flex-shrink-0" />
        </div>
        
        {/* Texto del label (animado) */}
        <span
          className={cn(
            'pr-3 font-medium text-sm whitespace-nowrap transition-all duration-500 ease-out overflow-hidden',
            (isActive || showLabel)
              ? 'max-w-xs opacity-100'
              : 'max-w-0 opacity-0'
          )}
        >
          {label}
        </span>
      </Link>
    );
  }

  // Variante mobile (lista lateral)
  return (
    <li>
      <Link
        to={path}
        onClick={onClick}
        className={cn(
          'flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-colors',
          isActive
            ? 'bg-black text-white font-medium'
            : 'text-gray-700 hover:bg-black hover:text-white'
        )}
      >
        <Icon size={16} />
        <span className="text-xs">{label}</span>
      </Link>
    </li>
  );
};
