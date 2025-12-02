import { useState, useEffect } from 'react';

export interface StockSettings {
  criticalThreshold: number;
  lowThreshold: number;
  minProfitMargin: number;
  excellentMargin: number;  // 👈 NUEVO
  defaultView: 'grid' | 'list';
  itemsPerPage: number;
}

const DEFAULT_SETTINGS: StockSettings = {
  criticalThreshold: 5,
  lowThreshold: 10,
  minProfitMargin: 20,
  excellentMargin: 50,  // 👈 NUEVO
  defaultView: 'grid',
  itemsPerPage: 12,
};

export const useStockSettings = () => {
  const [settings, setSettings] = useState<StockSettings>(DEFAULT_SETTINGS);

  // Cargar desde localStorage al montar
  useEffect(() => {
    const saved = localStorage.getItem('productStockSettings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSettings({ ...DEFAULT_SETTINGS, ...parsed });
      } catch (error) {
        console.error('Error al cargar configuración:', error);
      }
    }
  }, []);

  // Actualizar configuración y guardar en localStorage
  const updateSettings = (newSettings: Partial<StockSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    localStorage.setItem('productStockSettings', JSON.stringify(updated));
  };

  // Restablecer valores por defecto
  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    localStorage.setItem('productStockSettings', JSON.stringify(DEFAULT_SETTINGS));
  };

  return {
    settings,
    updateSettings,
    resetSettings,
  };
};