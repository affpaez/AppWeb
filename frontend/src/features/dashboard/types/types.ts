// src/features/dashboard/types/index.ts

/**
 * Estadísticas principales del dashboard
 */
export interface DashboardStats {
    totalProductos: number;
    ventasMes: number;
    stockCritico: number;
    topProducto: string;
    trends: {
      productos: number;
      ventas: number;
      stockCritico: number;
      crecimiento: number;
    };
  }
  
  /**
   * Actividad de ventas
   */
  export interface ActividadVenta {
    id: number;
    titulo: string;
    descripcion: string;
    monto: number;
    fecha: string;
    nombreUsuario: string;
  }
  
  /**
   * Actividad de stock (3 niveles: crítico, bajo, normal)
   */
  export interface ActividadStock {
    id: number;
    tipo: 'critico' | 'bajo' | 'normal';
    titulo: string;
    descripcion: string;
    stock: number;
    fecha: string;
  }
  
  /**
   * Actividad de productos (nuevo, eliminado, top vendido)
   */
  export interface ActividadProducto {
    id: number;
    accion: 'nuevo' | 'eliminado' | 'top_vendido';
    titulo: string;
    descripcion: string;
    stock?: number;
    cantidadVendida?: number;
    ventasMes?: number;
    precio?: number;
    costo?:number;
    fecha: string;
  }
  
  /**
   * Agrupación de todas las actividades
   */
  export interface ActividadesAgrupadas {
    ventas: ActividadVenta[];
    stock: ActividadStock[];
    productos: ActividadProducto[];
  }
  
  /**
   * Props para MiniStatCard
   */
  export interface MiniStatCardProps {
    label: string;
    value: string | number;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    subtitle?: string;
    trend?: {
      value: number;
      isPositive: boolean;
    };
    color: 'red' | 'green' | 'blue' | 'purple';
    isAlert?: boolean;
  }
  
  /**
   * Props para TopProductCard
   */
  export interface TopProductCardProps {
    producto: ActividadProducto;
    index: number;
  }
  
  /**
   * Configuración de colores para salud del almacén
   */
  export interface SaludAlmacenConfig {
    bg: string;
    text: string;
    label: string;
  }
  
  /**
   * Helper para calcular salud del almacén
   */
  export const calculateSaludAlmacen = (
    alertasCriticas: number,
    alertasBajas: number
  ): number => {
    return Math.max(0, 100 - (alertasCriticas * 15) - (alertasBajas * 5));
  };
  
  /**
   * Helper para obtener configuración de color según salud
   */
  export const getSaludAlmacenConfig = (salud: number): SaludAlmacenConfig => {
    if (salud >= 80) return { bg: 'bg-emerald-500', text: 'text-emerald-600', label: 'Excelente' };
    if (salud >= 60) return { bg: 'bg-green-500', text: 'text-green-600', label: 'Bien' };
    if (salud >= 40) return { bg: 'bg-yellow-500', text: 'text-yellow-600', label: 'Atención' };
    if (salud >= 20) return { bg: 'bg-orange-500', text: 'text-orange-600', label: 'Crítico' };
    return { bg: 'bg-red-500', text: 'text-red-600', label: 'Urgente' };
  };