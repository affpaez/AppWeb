import { useState } from 'react';
import { Settings, AlertCircle, TrendingDown, DollarSign, Eye, Grid3x3, List, RotateCcw, Save } from 'lucide-react';
import type { StockSettings } from '../hooks/useStockSettings';

interface SettingsTabContentProps {
  settings: StockSettings;
  onUpdate: (settings: Partial<StockSettings>) => void;
  onReset: () => void;
}

export const SettingsTabContent = ({ settings, onUpdate, onReset }: SettingsTabContentProps) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = (key: keyof StockSettings, value: any) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onUpdate(localSettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    if (window.confirm('¿Estás seguro de restablecer todas las configuraciones a sus valores por defecto?')) {
      onReset();
      setHasChanges(false);
      window.location.reload();
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl shadow-lg">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-black text-gray-900">Configuración de Productos</h2>
            <p className="text-sm text-gray-600">Personaliza alertas y preferencias de visualización</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-4 py-2.5 bg-gradient-to-br from-gray-900 to-gray-700 text-white border-2 border-gray-800 rounded-lg hover:from-gray-800 hover:to-gray-600 transition-all font-bold text-sm flex items-center gap-2 shadow-md hover:shadow-lg"
          >
            <RotateCcw size={16} strokeWidth={2.5} />
            Restablecer
          </button>

          {hasChanges && (
            <button
              onClick={handleSave}
              className="px-4 py-2.5 bg-gradient-to-br from-green-600 to-green-700 text-white text-sm font-bold rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2 border-2 border-green-500"
            >
              <Save size={16} strokeWidth={2.5} />
              Guardar Cambios
            </button>
          )}
        </div>
      </div>

      {/* GRID DE 3 COLUMNAS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* COLUMNA 1: ALERTAS DE STOCK */}
        <div className="bg-white rounded-xl border-2 border-gray-200 p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
            <h3 className="text-lg font-black text-gray-900">Alertas de Stock</h3>
          </div>
          <p className="text-sm text-gray-600 mb-6">
            Define los umbrales para identificar productos con stock crítico o bajo
          </p>

          {/* Stock Crítico */}
          <div className="space-y-2 mb-4">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-900">
              <div className="p-1.5 bg-red-100 rounded">
                <TrendingDown size={14} className="text-red-600" strokeWidth={2.5} />
              </div>
              Stock Crítico
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="1"
                max="50"
                value={localSettings.criticalThreshold}
                onChange={(e) => handleChange('criticalThreshold', parseInt(e.target.value) || 1)}
                className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-lg font-bold text-center"
              />
              <span className="text-xs text-gray-600 font-medium">unidades</span>
            </div>
          </div>

          {/* Stock Bajo */}
          <div className="space-y-2 mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-900">
              <div className="p-1.5 bg-orange-100 rounded">
                <TrendingDown size={14} className="text-orange-600" strokeWidth={2.5} />
              </div>
              Stock Bajo
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={localSettings.criticalThreshold + 1}
                max="100"
                value={localSettings.lowThreshold}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || localSettings.criticalThreshold + 1;
                  if (value > localSettings.criticalThreshold) {
                    handleChange('lowThreshold', value);
                  }
                }}
                className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all text-lg font-bold text-center"
              />
              <span className="text-xs text-gray-600 font-medium">unidades</span>
            </div>
          </div>

          {/* Vista Previa - se empuja al fondo */}
          <div className="mt-auto p-4 bg-gray-50 rounded-lg border-2 border-gray-100">
            <p className="text-xs font-bold text-gray-600 mb-3 uppercase tracking-wide">Vista Previa</p>
            <div className="space-y-2">
              <div className="px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 border-2 border-gray-800 shadow-sm">
                <TrendingDown size={12} strokeWidth={3} />
                Stock Crítico
              </div>
              <div className="px-3 py-1.5 bg-gray-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 border-2 border-gray-600 shadow-sm">
                <TrendingDown size={12} strokeWidth={3} />
                Stock Bajo
              </div>
              <div className="px-3 py-1.5 bg-green-600 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 border-2 border-green-500 shadow-sm">
                ✓ Stock Normal
              </div>
            </div>
          </div>
        </div>

        {/* COLUMNA 2: ALERTAS DE RENTABILIDAD */}
        <div className="bg-white rounded-xl border-2 border-gray-200 p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
            <h3 className="text-lg font-black text-gray-900">Alertas de Rentabilidad</h3>
          </div>
          <p className="text-sm text-gray-600 mb-6">
            Define los umbrales de margen para clasificar tus productos
          </p>

          {/* Input Margen Mínimo */}
          <div className="space-y-2 mb-4">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-900">
              <div className="p-1.5 bg-gray-100 rounded">
                <DollarSign size={14} className="text-gray-600" strokeWidth={2.5} />
              </div>
              Margen Mínimo (Revisar)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="0"
                max="100"
                value={localSettings.minProfitMargin}
                onChange={(e) => handleChange('minProfitMargin', parseInt(e.target.value) || 0)}
                className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500/20 focus:border-gray-500 transition-all text-lg font-bold text-center"
              />
              <span className="text-xl font-bold text-gray-900">%</span>
            </div>
            <p className="text-xs text-gray-500">
              Productos por debajo de este margen necesitan revisión
            </p>
          </div>

          {/* Input Margen Excelente */}
          <div className="space-y-2 mb-6">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-900">
              <div className="p-1.5 bg-green-100 rounded">
                <DollarSign size={14} className="text-green-600" strokeWidth={2.5} />
              </div>
              Margen Excelente
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={localSettings.minProfitMargin + 1}
                max="100"
                value={localSettings.excellentMargin || 50}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || localSettings.minProfitMargin + 1;
                  if (value > localSettings.minProfitMargin) {
                    handleChange('excellentMargin', value);
                  }
                }}
                className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-lg font-bold text-center"
              />
              <span className="text-xl font-bold text-gray-900">%</span>
            </div>
            <p className="text-xs text-gray-500">
              Productos con este margen o superior son excelentes
            </p>
          </div>

          {/* Vista Previa - se empuja al fondo */}
          <div className="mt-auto p-4 bg-gray-50 rounded-lg border-2 border-gray-100">
            <p className="text-xs font-bold text-gray-600 mb-3 uppercase tracking-wide">Vista Previa</p>
            <div className="space-y-2">
              <div className="px-3 py-1.5 bg-green-600 text-white text-xs font-bold rounded-lg border-2 border-green-500 shadow-sm text-center">
                ≥ {localSettings.excellentMargin || 50}% - Excelente
              </div>
              <div className="px-3 py-1.5 bg-gray-900 text-white text-xs font-bold rounded-lg border-2 border-gray-800 shadow-sm text-center">
                {localSettings.minProfitMargin}% - {(localSettings.excellentMargin || 50) - 1}% - Bueno
              </div>
              <div className="px-3 py-1.5 bg-gray-400 text-white text-xs font-bold rounded-lg border-2 border-gray-300 shadow-sm text-center">
                &lt; {localSettings.minProfitMargin}% - Revisar
              </div>
            </div>
          </div>
        </div>

        {/* COLUMNA 3: PREFERENCIAS DE VISUALIZACIÓN */}
        <div className="bg-white rounded-xl border-2 border-gray-200 p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
            <h3 className="text-lg font-black text-gray-900">Preferencias de Visualización</h3>
          </div>
          <p className="text-sm text-gray-600 mb-6">
            Personaliza cómo se muestran los productos
          </p>

          {/* Vista por defecto */}
          <div className="space-y-2 mb-4">
            <label className="text-sm font-bold text-gray-900">Vista por Defecto</label>
            <div className="space-y-2">
              <button
                onClick={() => handleChange('defaultView', 'grid')}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all flex items-center justify-center gap-2 font-bold text-sm ${
                  localSettings.defaultView === 'grid'
                    ? 'bg-gradient-to-br from-gray-900 to-gray-700 text-white border-gray-800 shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-900'
                }`}
              >
                <Grid3x3 size={18} strokeWidth={2.5} />
                Cuadrícula
              </button>
              <button
                onClick={() => handleChange('defaultView', 'list')}
                className={`w-full px-4 py-3 rounded-lg border-2 transition-all flex items-center justify-center gap-2 font-bold text-sm ${
                  localSettings.defaultView === 'list'
                    ? 'bg-gradient-to-br from-gray-900 to-gray-700 text-white border-gray-800 shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-900'
                }`}
              >
                <List size={18} strokeWidth={2.5} />
                Lista
              </button>
            </div>
          </div>

          {/* Productos por página */}
          <div className="space-y-2 mb-6">
            <label className="text-sm font-bold text-gray-900">Productos por Página</label>
            <select
              value={localSettings.itemsPerPage}
              onChange={(e) => handleChange('itemsPerPage', parseInt(e.target.value))}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/20 focus:border-gray-900 transition-all font-bold text-sm"
            >
              <option value={12}>12 productos</option>
              <option value={24}>24 productos</option>
              <option value={36}>36 productos</option>
              <option value={48}>48 productos</option>
            </select>
          </div>

          {/* Espaciador invisible para alinear altura */}
          <div className="flex-grow"></div>
        </div>

      </div>
    </div>
  );
};