// src/features/dashboard/hooks/useDashboard.ts
import { useState, useEffect } from 'react';
import { dashboardService } from '../api/api';
import { useStockSettings } from '../../products/hooks/useStockSettings';
import type { DashboardStats, ActividadesAgrupadas } from '../types/types';

export const useDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [actividades, setActividades] = useState<ActividadesAgrupadas | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { settings } = useStockSettings();

  const loadDashboardData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [statsData, actividadesData] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getActividadesAgrupadas(),
      ]);

      setStats(statsData);
      
      // Recalcular alertas de stock con los umbrales configurados
      if (actividadesData?.stock) {
        console.log('📦 Datos de stock del backend:', actividadesData.stock);
        console.log('⚙️ Umbrales configurados:', {
          critico: settings.criticalThreshold,
          bajo: settings.lowThreshold
        });

        const stockRecalculado = actividadesData.stock
          .map((item: any) => {
            // ⭐ FIX: Detectar el nombre correcto del campo (stock o stockActual)
            const stockValue = item.stock ?? item.stockActual ?? 0;
            
            let tipo: 'critico' | 'bajo' | 'ok' = 'ok';
            
            if (stockValue <= settings.criticalThreshold) {
              tipo = 'critico';
            } else if (stockValue <= settings.lowThreshold) {
              tipo = 'bajo';
            }

            console.log(`📊 ${item.titulo || item.producto}: stock=${stockValue}, tipo=${tipo}`);

            return {
              ...item,
              tipo,
              // Asegurar que ambos campos existan
              stock: stockValue,
              stockActual: stockValue,
            };
          })
          .filter((s: any) => s.tipo !== 'ok')
          .sort((a: any, b: any) => {
            // Ordenar: críticos primero, luego por stock ascendente
            if (a.tipo === 'critico' && b.tipo !== 'critico') return -1;
            if (a.tipo !== 'critico' && b.tipo === 'critico') return 1;
            const aStock = a.stock ?? a.stockActual ?? 0;
            const bStock = b.stock ?? b.stockActual ?? 0;
            return aStock - bStock;
          });

        console.log('✅ Stock recalculado (solo alertas):', stockRecalculado);
        console.log(`🔢 Total de alertas: ${stockRecalculado.length}`);

        setActividades({
          ...actividadesData,
          stock: stockRecalculado,
        });
      } else {
        console.log('❌ No hay datos de stock del backend');
        setActividades(actividadesData);
      }
    } catch (err: any) {
      console.error('Error al cargar dashboard:', err);
      setError(err.response?.data?.message || 'Error al cargar los datos del dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
    
    // Agregar listener para cambios en la configuración
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'productStockSettings') {
        console.log('⚙️ Configuración cambiada, recargando dashboard...');
        loadDashboardData();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [settings.criticalThreshold, settings.lowThreshold]);

  return {
    stats,
    actividades,
    isLoading,
    error,
    refresh: loadDashboardData,
  };
};