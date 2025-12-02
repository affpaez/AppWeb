import api from '../api/axios';
import type { Product } from '../../entities/product/model/types';

// Interfaz del producto del backend
interface BackendProduct {
  id: number;
  codigo: string;
  nombre: string;
  descripcion: string;
  precio: number | string;
  stock: number;
  imagen: string | null;
  activo: boolean;
  categoria: {
    id: number;
    nombre: string;
  };
}

// Generar imagen según categoría
const getImageByCategory = (categoria: string): string => {
  const categoryImages: { [key: string]: string } = {
    'Cerraduras': 'https://cdn.homedepot.com.mx/productos/169959/169959-a2.jpg',
    'Llaves': 'https://http2.mlstatic.com/D_821380-MLM85517331158_062025-C.jpg',
    'Candados': 'https://m.media-amazon.com/images/I/81LClXPWkhL.jpg',
    'Chapas': 'https://cdn.homedepot.com.mx/productos/154272/154272-d.jpg',
    'Bisagras': 'https://m.media-amazon.com/images/I/51TasnjTwoL.jpg',
    'Herrajes': 'https://cdn.homedepot.com.mx/productos/140104/140104-d.jpg',
    'Cilindros': 'https://m.media-amazon.com/images/I/41jkVO7XqXL.jpg',
    'Seguridad': 'https://mopecsecurity.com/wp-content/uploads/2023/06/CerraduraElectromagnetica.jpg',
  };
  
  return categoryImages[categoria] || 'https://http2.mlstatic.com/D_821380-MLM85517331158_062025-C.jpg';
};

// Convertir producto del backend al formato del frontend
const mapBackendProduct = (backendProduct: BackendProduct): Product => {
  const precio = typeof backendProduct.precio === 'string' 
    ? parseFloat(backendProduct.precio) 
    : backendProduct.precio;

  return {
    id: backendProduct.id.toString(),
    codigo: backendProduct.codigo,
    categoria: backendProduct.categoria.nombre,
    nombre: backendProduct.nombre,
    precio: precio,
    stock: backendProduct.stock,
    descripcion: backendProduct.descripcion,
    imagen: backendProduct.imagen || getImageByCategory(backendProduct.categoria.nombre),
    estado: backendProduct.activo ? 'activo' : 'inactivo',
  };
};

export const productService = {
  // Obtener todos los productos
  async getAllProducts(): Promise<Product[]> {
    try {
      const response = await api.get<BackendProduct[]>('/productos');
      return response.data.map(mapBackendProduct);
    } catch (error) {
      console.error('Error al obtener productos:', error);
      throw error;
    }
  },

  // Obtener producto por ID
  async getProductById(id: string): Promise<Product> {
    try {
      const response = await api.get<BackendProduct>(`/productos/${id}`);
      return mapBackendProduct(response.data);
    } catch (error) {
      console.error('Error al obtener producto:', error);
      throw error;
    }
  },

  // Filtrar productos por categoría
  getProductsByCategory(products: Product[], categoria: string): Product[] {
    return products.filter(product => 
      product.categoria.toLowerCase() === categoria.toLowerCase() && 
      product.estado === 'activo'
    );
  },

  // Obtener todas las categorías únicas
  getCategories(products: Product[]): string[] {
    return [...new Set(products.map(p => p.categoria))];
  },

  // Buscar productos
  searchProducts(products: Product[], query: string): Product[] {
    const lowercaseQuery = query.toLowerCase();
    return products.filter(product => 
      product.estado === 'activo' && (
        product.nombre.toLowerCase().includes(lowercaseQuery) ||
        product.descripcion.toLowerCase().includes(lowercaseQuery) ||
        product.codigo.toLowerCase().includes(lowercaseQuery) ||
        product.categoria.toLowerCase().includes(lowercaseQuery)
      )
    );
  },
};
