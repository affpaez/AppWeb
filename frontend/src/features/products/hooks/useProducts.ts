import { useState, useMemo, useEffect } from 'react';
import type { ProductFiltersState, Product, Categoria, ProductFormData } from '../types';
import api from '../../../api/api';
import { isAxiosError } from 'axios';
import { uploadImage, updateImage, deleteImage } from '../../../shared/utils/uploadImage';

export const useProducts = () => {
  const [filters, setFilters] = useState<ProductFiltersState>({
    search: '',
  });

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Categoria[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/productos');
      setAllProducts(response.data);
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al cargar productos'
        : 'Error al cargar productos';
      console.error('Error al recargar productos:', message);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get('/productos'),
          api.get('/categorias'),
        ]);
        setAllProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        const message = isAxiosError(err)
          ? err.response?.data?.message || 'Error al cargar los datos'
          : 'Error al cargar los datos';
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];
    const lowerSearch = filters.search.trim().toLowerCase();

    if (lowerSearch) {
      result = result.filter(
        p =>
          p.nombre.toLowerCase().includes(lowerSearch) ||
          p.codigo.toLowerCase().includes(lowerSearch)
      );
    }

    if (filters.categoria) {
      result = result.filter(p => p.categoria.nombre === filters.categoria);
    }

    if (filters.estado) {
      const isActive = filters.estado === 'activo';
      result = result.filter(p => p.activo === isActive);
    }

    return result;
  }, [filters, allProducts]);

  // ========================================
  // FUNCIONES CRUD 
  // ========================================

  /**
   * Crear producto con imagen
   */
  const createProduct = async (data: ProductFormData, imageFile: File | null) => {
    try {
      let imagenUrl: string | undefined = undefined;

      // 1. Subir imagen a Supabase si existe
      if (imageFile) {
        imagenUrl = await uploadImage(imageFile, 'productos');
      }

      // 2. Crear producto con la URL
      const productData = {
        ...data,
        imagen: imagenUrl,
      };

      await api.post('/productos', productData);
      await fetchProducts();
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al crear producto'
        : 'Error al crear producto';
      throw new Error(message);
    }
  };

  /**
   * Actualizar producto con posibilidad de cambiar imagen
   */
  const updateProduct = async (
    id: number, 
    data: Partial<ProductFormData>, 
    newImageFile: File | null
  ) => {
    try {
      let imagenUrl = data.imagen;

      // Si hay nueva imagen, actualizar
      if (newImageFile) {
        imagenUrl = await updateImage(data.imagen || null, newImageFile, 'productos');
      }

      const productData = {
        ...data,
        imagen: imagenUrl,
      };

      await api.patch(`/productos/${id}`, productData);
      await fetchProducts();
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al actualizar producto'
        : 'Error al actualizar producto';
      throw new Error(message);
    }
  };

  /**
   * Eliminar producto (y su imagen)
   */
  const deleteProduct = async (id: number) => {
    try {
      // Buscar el producto para obtener su imagen
      const product = allProducts.find(p => p.id === id);
      
      // Eliminar del backend
      await api.delete(`/productos/${id}`);
      
      // Eliminar imagen de Supabase si existe
      if (product?.imagen) {
        await deleteImage(product.imagen);
      }
      
      await fetchProducts();
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al eliminar producto'
        : 'Error al eliminar producto';
      throw new Error(message);
    }
  };

  // ========================================
  // CRUD DE CATEGORÍAS 
  // ========================================

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categorias');
      setCategories(response.data);
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al cargar categorías'
        : 'Error al cargar categorías';
      console.error('Error al recargar categorías:', message);
    }
  };

  const createCategory = async (data: { nombre: string; descripcion: string }) => {
    try {
      const response = await api.post('/categorias', data);
      setCategories(prev => [...prev, response.data]);
      return response.data;
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al crear categoría'
        : 'Error al crear categoría';
      throw new Error(message);
    }
  };

  const updateCategory = async (id: number, data: { nombre?: string; descripcion?: string }) => {
    try {
      await api.patch(`/categorias/${id}`, data);
      await fetchCategories();
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al actualizar categoría'
        : 'Error al actualizar categoría';
      throw new Error(message);
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      await api.delete(`/categorias/${id}`);
      setCategories(prev => prev.filter(cat => cat.id !== id));
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al eliminar categoría'
        : 'Error al eliminar categoría';
      throw new Error(message);
    }
  };

  // ========================================
  // FUNCIONES DE FILTRADO 
  // ========================================

  const setSearchQuery = (search: string) => {
    setFilters(prev => ({ ...prev, search }));
  };

  const setCategoria = (categoria?: string) => {
    setFilters(prev => ({ ...prev, categoria }));
  };

  const setEstado = (estado?: 'activo' | 'inactivo') => {
    setFilters(prev => ({ ...prev, estado }));
  };

  const clearFilters = () => {
    setFilters({ search: '' });
  };

  return {
    products: filteredProducts,
    categories,
    filters,
    isLoading,
    error,
    setSearchQuery,
    setCategoria,
    setEstado,
    clearFilters,
    createProduct,
    updateProduct,
    deleteProduct,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
};