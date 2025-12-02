export interface Product {
  id: string;
  codigo: string;
  categoria: string;
  nombre: string;
  precio: number;
  stock: number;
  descripcion: string;
  imagen: string;
  estado: 'activo' | 'inactivo';
}

export interface ProductFilter {
  categoria?: string;
  search?: string;
  estado?: 'activo' | 'inactivo';
}
