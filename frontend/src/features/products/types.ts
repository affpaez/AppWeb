// src/features/products/types.ts

// ========================================
// TIPOS BASE DE LA API (Backend - Jesús)
// ========================================

export interface Categoria {
    id: number;
    nombre: string;
    descripcion?: string;
    activo: boolean;
  }
  
  export interface Product {
    id: number;                    
    codigo: string;
    nombre: string;
    costo: number;
    precio: number;
    stock: number;
    descripcion?: string;
    imagen?: string;
    activo: boolean;               
    createdAt: string;
    categoria: Categoria;         
  }
  
  // ========================================
  // TIPOS PARA FORMULARIOS Y UI (Frontend)
  // ========================================
  
  export interface ProductFormData {
    codigo: string;
    categoriaId: number;          
    nombre: string;
    precio: number;
    stock: number;
    costo: number;
    descripcion?: string;
    imagen?: string;
    activo?: boolean;
  }
  
  export interface ProductFilters {
    search: string;
    categoria?: string;            // Puede ser nombre o ID como string
    estado?: 'activo' | 'inactivo';
    minPrecio?: number;
    maxPrecio?: number;
  }
  
  export interface ProductFiltersState {
    search: string;
    categoria?: string;
    estado?: 'activo' | 'inactivo';
  }
  
  // ========================================
  // TIPOS PARA MODALES (Tuyos - mantener)
  // ========================================
  
  export interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    product?: Product | null;
    mode?: 'create' | 'edit';
    onSubmit: (data: ProductFormData) => void;
  }
  
  export interface ProductDeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    productName?: string;
  }
  
  // ========================================
  // HELPERS / UTILIDADES
  // ========================================
  
  /**
   * Convierte un Product de la API a formato para formulario
   */
  export const productToFormData = (product: Product): ProductFormData => ({
    codigo: product.codigo,
    categoriaId: product.categoria.id,
    nombre: product.nombre,
    precio: product.precio,
    stock: product.stock,
    costo: product.costo,
    descripcion: product.descripcion || '',
    imagen: product.imagen,
    activo: product.activo,
  });
  
  /**
   * Helper para mostrar el estado como texto
   */
  export const getEstadoText = (activo: boolean): string => 
    activo ? 'Activo' : 'Inactivo';
  
  /**
   * Helper para convertir estado string a boolean
   */
  export const estadoToBoolean = (estado: 'activo' | 'inactivo'): boolean => 
    estado === 'activo';