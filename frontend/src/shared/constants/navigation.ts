import { Home, Package, ShoppingCart, BarChart3, Users, type LucideIcon } from 'lucide-react';

export interface MenuItem {
  path: string;
  icon: LucideIcon;
  label: string;
}

export const MENU_ITEMS: MenuItem[] = [
  { 
    path: '/dashboard', 
    icon: Home, 
    label: 'Dashboard' 
  },
  { 
    path: '/productos', 
    icon: Package, 
    label: 'Productos' 
  },
  { 
    path: '/ventas', 
    icon: ShoppingCart, 
    label: 'Ventas' 
  },
  { 
    path: '/reportes', 
    icon: BarChart3, 
    label: 'Reportes' 
  },
  { 
    path: '/gestion-usuarios', 
    icon: Users, 
    label: 'Usuarios' 
  },
] as const;