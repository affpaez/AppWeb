// src/features/reports/hooks/useReports.ts
import { useState, useEffect, useCallback } from 'react';
import { reportsApi } from '../api/reportsApi';
import type { LowStockProduct, TopSellingProduct, BalanceReport, DateRange } from '../types';

export const useReports = () => {
  const [lowStock, setLowStock] = useState<LowStockProduct[]>([]);
  const [topSelling, setTopSelling] = useState<TopSellingProduct[]>([]);
  const [balance, setBalance] = useState<BalanceReport | null>(null);
  
  const [isLoadingLowStock, setIsLoadingLowStock] = useState(false);
  const [isLoadingTopSelling, setIsLoadingTopSelling] = useState(false);
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  
  const [error, setError] = useState<string | null>(null);

  // Cargar productos con bajo stock
  const fetchLowStock = useCallback(async () => {
    setIsLoadingLowStock(true);
    setError(null);
    try {
      const data = await reportsApi.getLowStock();
      setLowStock(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al cargar productos con bajo stock';
      setError(message);
      console.error('Error fetching low stock:', err);
    } finally {
      setIsLoadingLowStock(false);
    }
  }, []);

  // Cargar productos más vendidos
  const fetchTopSelling = useCallback(async () => {
    setIsLoadingTopSelling(true);
    setError(null);
    try {
      const data = await reportsApi.getTopSelling();
      setTopSelling(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al cargar productos más vendidos';
      setError(message);
      console.error('Error fetching top selling:', err);
    } finally {
      setIsLoadingTopSelling(false);
    }
  }, []);

  // Cargar balance
  const fetchBalance = useCallback(async (dateRange?: DateRange) => {
    setIsLoadingBalance(true);
    setError(null);
    try {
      const data = await reportsApi.getBalance(dateRange);
      setBalance(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al cargar balance';
      setError(message);
      console.error('Error fetching balance:', err);
    } finally {
      setIsLoadingBalance(false);
    }
  }, []);

  // Limpiar balance (resetear a null)
  const clearBalance = useCallback(() => {
    setBalance(null);
    setError(null);
  }, []);

  // Exportar balance a CSV
  const exportBalance = useCallback(async (dateRange?: DateRange) => {
    setIsExporting(true);
    setError(null);
    try {
      await reportsApi.downloadBalanceCSV(dateRange);
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al exportar balance';
      setError(message);
      console.error('Error exporting balance:', err);
      return false;
    } finally {
      setIsExporting(false);
    }
  }, []);

  // Cargar todos los reportes inicialmente
  useEffect(() => {
    fetchLowStock();
    fetchTopSelling();
    fetchBalance();
  }, [fetchLowStock, fetchTopSelling, fetchBalance]);

  return {
    // Data
    lowStock,
    topSelling,
    balance,
    
    // Loading states
    isLoadingLowStock,
    isLoadingTopSelling,
    isLoadingBalance,
    isExporting,
    
    // Error
    error,
    
    // Actions
    fetchLowStock,
    fetchTopSelling,
    fetchBalance,
    clearBalance,
    exportBalance,
    
    // Computed
    hasData: lowStock.length > 0 || topSelling.length > 0 || balance !== null,
  };
};