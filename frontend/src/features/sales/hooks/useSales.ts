// src/features/sales/hooks/useSales.ts

import { useState, useMemo, useEffect } from 'react';
import { isAxiosError } from 'axios';
import type { Venta, SalesFiltersState } from '../types';
import { getAllSales, getSaleById } from '../api/salesApi';

export const useSales = () => {
  const [filters, setFilters] = useState<SalesFiltersState>({
    search: '',
  });

  const [allSales, setAllSales] = useState<Venta[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Función para recargar ventas
  const fetchSales = async () => {
    try {
      const data = await getAllSales();
      setAllSales(data);
    } catch (err) {
      const message = isAxiosError(err)
        ? err.response?.data?.message || 'Error al cargar ventas'
        : 'Error al cargar ventas';
      console.error('Error al recargar ventas:', message);
    }
  };

  // Carga inicial de datos
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getAllSales();
        setAllSales(data);
      } catch (err) {
        const message = isAxiosError(err)
          ? err.response?.data?.message || 'Error al cargar las ventas'
          : 'Error al cargar las ventas';
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Ventas filtradas
  const filteredSales = useMemo(() => {
    let result = [...allSales];
    const lowerSearch = filters.search.trim().toLowerCase();

    // Filtro por búsqueda (ID de venta o nombre de usuario)
    if (lowerSearch) {
      result = result.filter(
        sale =>
          sale.id.toString().includes(lowerSearch) ||
          sale.usuario.name.toLowerCase().includes(lowerSearch) ||
          sale.usuario.email.toLowerCase().includes(lowerSearch)
      );
    }

    // Filtro por fecha inicio
    if (filters.startDate) {
      const startDate = new Date(filters.startDate);
      startDate.setHours(0, 0, 0, 0);
      result = result.filter(sale => new Date(sale.createdAt) >= startDate);
    }

    // Filtro por fecha fin
    if (filters.endDate) {
      const endDate = new Date(filters.endDate);
      endDate.setHours(23, 59, 59, 999);
      result = result.filter(sale => new Date(sale.createdAt) <= endDate);
    }

    // Filtro por usuario
    if (filters.usuarioId) {
      result = result.filter(sale => sale.usuarioId === filters.usuarioId);
    }

    return result;
  }, [filters, allSales]);

  // ========================================
  // FUNCIONES DE FILTRADO
  // ========================================

  const setSearchQuery = (search: string) => {
    setFilters(prev => ({ ...prev, search }));
  };

  const setDateRange = (startDate?: string, endDate?: string) => {
    setFilters(prev => ({ ...prev, startDate, endDate }));
  };

  const setUsuarioFilter = (usuarioId?: number) => {
    setFilters(prev => ({ ...prev, usuarioId }));
  };

  const clearFilters = () => {
    setFilters({ search: '' });
  };

  // ========================================
  // ESTADÍSTICAS
  // ========================================

  const statistics = useMemo(() => {
    const totalVentas = filteredSales.length;
    const totalIngresos = filteredSales.reduce((sum, sale) => sum + Number(sale.total), 0);
    const totalProductos = filteredSales.reduce(
      (sum, sale) => sum + sale.detalles.reduce((s, d) => s + d.cantidad, 0),
      0
    );
    const promedioVenta = totalVentas > 0 ? totalIngresos / totalVentas : 0;

    return {
      totalVentas,
      totalIngresos,
      totalProductos,
      promedioVenta,
    };
  }, [filteredSales]);

  return {
    // Datos y filtros
    sales: filteredSales,
    filters,
    isLoading,
    error,
    statistics,

    // Funciones de filtrado
    setSearchQuery,
    setDateRange,
    setUsuarioFilter,
    clearFilters,

    // Funciones auxiliares
    fetchSales,
    getSaleById,
  };
};