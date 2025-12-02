// src/features/sales/types.ts

// ========================================
// TIPOS BASE DE LA API (Backend)
// ========================================

export interface Usuario {
  id: number;
  name: string;      // En el backend es 'name', no 'nombre'
  email: string;
  rol: 'admin' | 'cliente';
}

export interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  precio: number;
  costo: number;     // ⬅️ AGREGADO: Para calcular ganancia
  stock: number;
  activo: boolean;
}

export interface DetalleVenta {
  id: number;
  ventaId: number;
  productoId: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  producto: Producto;
}

export interface Venta {
  id: number;
  usuarioId: number;
  total: number;
  createdAt: string;
  usuario: Usuario;
  detalles: DetalleVenta[];
}

// ========================================
// TIPOS PARA FORMULARIOS Y UI (Frontend)
// ========================================

export interface ProductoVentaDto {
  productoId: number;
  cantidad: number;
}

export interface CreateVentaDto {
  productos: ProductoVentaDto[];
}

export interface SalesFilters {
  search: string;          // Buscar por ID de venta o nombre de usuario
  startDate?: string;      // Fecha inicio (YYYY-MM-DD)
  endDate?: string;        // Fecha fin (YYYY-MM-DD)
  usuarioId?: number;      // Filtrar por usuario específico
  minTotal?: number;       // Total mínimo
  maxTotal?: number;       // Total máximo
}

export interface SalesFiltersState {
  search: string;
  startDate?: string;
  endDate?: string;
  usuarioId?: number;
}

// ========================================
// TIPOS PARA ESTADÍSTICAS
// ========================================

export interface SalesStatistics {
  totalVentas: number;
  totalIngresos: number;
  totalCostos: number;        // ⬅️ NUEVO
  gananciaNeta: number;       // ⬅️ NUEVO
  margenPromedio: number;     // ⬅️ NUEVO (en %)
  totalProductos: number;
  promedioVenta: number;
}

// ========================================
// TIPOS PARA MODALES
// ========================================

export interface SaleDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  saleId: number | null;
}

// ========================================
// HELPERS / UTILIDADES
// ========================================

/**
 * Formatea una fecha ISO a formato legible
 */
export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

/**
 * Formatea un número como moneda mexicana
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amount);
};

/**
 * Formatea un porcentaje
 */
export const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

/**
 * Calcula el total de productos en una venta
 */
export const getTotalProductos = (detalles: DetalleVenta[]): number => {
  return detalles.reduce((sum, detalle) => sum + detalle.cantidad, 0);
};

/**
 * Calcula el costo total de una venta
 */
export const getCostoTotal = (detalles: DetalleVenta[]): number => {
  return detalles.reduce(
    (sum, detalle) => sum + (detalle.producto.costo * detalle.cantidad),
    0
  );
};

/**
 * Calcula la ganancia de una venta (Total - Costo)
 */
export const getGananciaVenta = (venta: Venta): number => {
  const costoTotal = getCostoTotal(venta.detalles);
  return Number(venta.total) - costoTotal;
};

/**
 * Calcula el margen de ganancia en porcentaje
 */
export const getMargenGanancia = (venta: Venta): number => {
  const total = Number(venta.total);
  if (total === 0) return 0;
  const ganancia = getGananciaVenta(venta);
  return (ganancia / total) * 100;
};

/**
 * Obtiene el resumen de productos de una venta
 */
export const getProductosSummary = (detalles: DetalleVenta[]): string => {
  if (detalles.length === 0) return 'Sin productos';
  if (detalles.length === 1) return `${detalles[0].producto.nombre} (${detalles[0].cantidad})`;
  return `${detalles.length} productos diferentes`;
};