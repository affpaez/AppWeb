// src/features/reports/api/reportsApi.ts
import api from '../../../api/api'; // ✅ Usar tu cliente existente
import type { LowStockProduct, TopSellingProduct, BalanceReport, DateRange } from '../types';

export const reportsApi = {
  /**
   * Obtener productos con bajo stock
   */
  getLowStock: async (): Promise<LowStockProduct[]> => {
    const response = await api.get<LowStockProduct[]>('/reportes/bajo-stock');
    return response.data;
  },

  /**
   * Obtener productos más vendidos
   */
  getTopSelling: async (): Promise<TopSellingProduct[]> => {
    const response = await api.get<TopSellingProduct[]>('/reportes/mas-vendidos');
    return response.data;
  },

  /**
   * Obtener balance con rango de fechas
   */
  getBalance: async (dateRange?: DateRange): Promise<BalanceReport> => {
    const params = dateRange ? {
      fechaInicio: dateRange.fechaInicio,
      fechaFin: dateRange.fechaFin
    } : {};
    
    const response = await api.get<BalanceReport>('/reportes/balance', { params });
    return response.data;
  },

  /**
   * Exportar balance a CSV
   */
  exportBalance: async (dateRange?: DateRange): Promise<string> => {
    const params = dateRange ? {
      fechaInicio: dateRange.fechaInicio,
      fechaFin: dateRange.fechaFin
    } : {};
    
    const response = await api.get<string>('/reportes/balance/exportar', { params });
    return response.data;
  },

  /**
   * Descargar CSV del balance
   */
  downloadBalanceCSV: async (dateRange?: DateRange): Promise<void> => {
    try {
      const csvData = await reportsApi.exportBalance(dateRange);
      
      // Crear blob y descargar
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `balance_${dateRange?.fechaInicio || 'report'}_${dateRange?.fechaFin || 'today'}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error al descargar CSV:', error);
      throw error;
    }
  }
};