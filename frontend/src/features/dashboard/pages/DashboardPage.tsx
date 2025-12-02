// src/features/dashboard/pages/DashboardPage.tsx
import { useState, useRef, useEffect } from 'react';
import { Package, ShoppingCart, TrendingUp, AlertCircle, Loader2, Palette, Crown } from 'lucide-react';
import { VentaActivityCard } from '../components/VentaActivityCard';
import { StockActivityCard } from '../components/StockActivityCard';
import { ProductoActivityCard } from '../components/ProductoActivityCard';
import { TopProductCard } from '../components/TopProductCard';
import { useDashboard } from '../hooks/useDashboard';
import { formatCurrency } from '../../../shared/utils/utils';

type ThemeColor = 'gray' | 'blue' | 'purple' | 'green' | 'orange' | 'black';
type TabType = 'ventas' | 'inventario';

const themes = {
  gray: {
    primary: 'gray-900',
    secondary: 'gray-700',
    light: 'gray-100',
    border: 'gray-200',
    hover: 'gray-800',
    gradient: 'from-gray-900 to-gray-700',
  },
  blue: {
    primary: 'blue-600',
    secondary: 'blue-700',
    light: 'blue-100',
    border: 'blue-200',
    hover: 'blue-700',
    gradient: 'from-blue-600 to-blue-700',
  },
  purple: {
    primary: 'purple-600',
    secondary: 'purple-700',
    light: 'purple-100',
    border: 'purple-200',
    hover: 'purple-700',
    gradient: 'from-purple-600 to-purple-700',
  },
  green: {
    primary: 'green-600',
    secondary: 'green-700',
    light: 'green-100',
    border: 'green-200',
    hover: 'green-700',
    gradient: 'from-green-600 to-green-700',
  },
  orange: {
    primary: 'orange-600',
    secondary: 'orange-700',
    light: 'orange-100',
    border: 'orange-200',
    hover: 'orange-700',
    gradient: 'from-orange-600 to-orange-700',
  },
  black: {
    primary: 'black',
    secondary: 'gray-900',
    light: 'gray-100',
    border: 'gray-300',
    hover: 'gray-800',
    gradient: 'from-black to-gray-900',
  },
};

export const DashboardPage = () => {
  const [themeColor, setThemeColor] = useState<ThemeColor>('black');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [expandedProductIndex, setExpandedProductIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('ventas');
  
  const { stats, actividades, isLoading, error } = useDashboard();
  const topProductsRef = useRef<HTMLDivElement>(null);
  const colorPickerRef = useRef<HTMLDivElement>(null);
  const colorButtonRef = useRef<HTMLButtonElement>(null);

  const theme = themes[themeColor];

  // Efectos para cerrar elementos al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (expandedProductIndex !== null && topProductsRef.current && !topProductsRef.current.contains(event.target as Node)) {
        setExpandedProductIndex(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [expandedProductIndex]);

  useEffect(() => {
    const handleClickOutsideColorPicker = (event: MouseEvent) => {
      if (showColorPicker && colorPickerRef.current && !colorPickerRef.current.contains(event.target as Node) && colorButtonRef.current && !colorButtonRef.current.contains(event.target as Node)) {
        setShowColorPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutsideColorPicker);
    return () => document.removeEventListener('mousedown', handleClickOutsideColorPicker);
  }, [showColorPicker]);

  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (expandedProductIndex !== null) setExpandedProductIndex(null);
        if (showColorPicker) setShowColorPicker(false);
      }
    };
    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, [expandedProductIndex, showColorPicker]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-gray-900 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="bg-white border-2 border-red-200 text-red-700 px-8 py-6 rounded-2xl flex items-center gap-4 shadow-lg max-w-md">
          <div className="p-3 bg-red-100 rounded-xl">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold mb-1">Error al cargar</h3>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const alertasCriticas = actividades?.stock.filter(s => s.tipo === 'critico').length || 0;
  const productosNuevos = actividades?.productos.filter(p => p.accion === 'nuevo').length || 0;
  const productosEliminados = actividades?.productos.filter(p => p.accion === 'eliminado').length || 0;
  const ventasHoy = actividades?.ventas.length || 0;
  
  const ventasMesValue = stats?.ventasMes || 0;
  const ventasMesFormateado = isNaN(ventasMesValue) ? '$0.00' : formatCurrency(ventasMesValue);

  const topProductos = actividades?.productos.filter(p => p.accion === 'top_vendido') || [];
  const productosActividad = actividades?.productos.filter(p => p.accion !== 'top_vendido') || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Selector de Color */}
      
      <div className="max-w-[1800px] mx-auto p-4 sm:p-6 lg:p-8">
        {/* Top Productos - Scroll horizontal */}
        <div className="mb-6" ref={topProductsRef}>
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 sm:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2.5 rounded-xl bg-gradient-to-br ${theme.gradient}`}>
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-gray-900">Top Productos</h2>
                <p className="text-xs text-gray-600">Los 5 más vendidos del mes • Click para expandir</p>
              </div>
            </div>

            {topProductos.length === 0 ? (
              <div className="text-center py-8">
                <Crown className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-sm font-bold text-gray-600">No hay productos destacados</p>
                <p className="text-xs text-gray-500 mt-1">Realiza ventas para ver tus productos aquí</p>
              </div>
            ) : (
              <div className="overflow-x-auto pb-2">
                <div className="flex gap-3 sm:gap-4 justify-center min-w-max mx-auto">
                  {topProductos.slice(0, 5).map((producto, index) => (
                    <TopProductCard
                      key={producto.id}
                      producto={producto}
                      index={index}
                      isExpanded={expandedProductIndex === index}
                      isBlurred={expandedProductIndex !== null && expandedProductIndex !== index}
                      onClick={() => setExpandedProductIndex(expandedProductIndex === index ? null : index)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats Centradas Arriba */}
        <div className="flex justify-center mb-6">
          <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
            <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-3 sm:p-4 hover:border-green-600 transition-all duration-200">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Ventas Hoy</p>
                  <p className="text-sm sm:text-lg font-bold text-green-600">{ventasHoy}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-3 sm:p-4 hover:border-purple-600 transition-all duration-200">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Nuevos</p>
                  <p className="text-sm sm:text-lg font-bold text-purple-600">{productosNuevos}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 p-3 sm:p-4 hover:border-red-600 transition-all duration-200">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">Alertas</p>
                  <p className="text-sm sm:text-lg font-bold text-red-600">{alertasCriticas}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TABS ESTILO CARPETA (en su posición original) */}
        <div className="mb-0">
          <div className="flex items-end gap-0.5">
            <button
              onClick={() => setActiveTab('ventas')}
              className={`
                relative px-5 sm:px-7 py-3 rounded-t-xl font-bold text-sm transition-all duration-200
                flex items-center gap-2.5 border-2 border-b-0
                ${activeTab === 'ventas'
                  ? 'bg-white text-gray-900 border-gray-300 shadow-lg scale-[1.02] z-20'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 border-gray-300 hover:scale-[1.01] z-10'
                }
              `}
              style={{
                clipPath: activeTab === 'ventas' 
                  ? 'polygon(0 100%, 0 8%, 8% 0, 92% 0, 100% 8%, 100% 100%)'
                  : 'polygon(0 100%, 0 12%, 10% 0, 90% 0, 100% 12%, 100% 100%)'
              }}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === 'ventas' ? 'bg-gradient-to-br from-black to-gray-900' : 'bg-gray-300'}`}>
                <ShoppingCart size={16} strokeWidth={2.5} className={activeTab === 'ventas' ? 'text-white' : 'text-gray-600'} />
              </div>
              <span>Ventas</span>
            </button>

            <button
              onClick={() => setActiveTab('inventario')}
              className={`
                relative px-5 sm:px-7 py-3 rounded-t-xl font-bold text-sm transition-all duration-200
                flex items-center gap-2.5 border-2 border-b-0
                ${activeTab === 'inventario'
                  ? 'bg-white text-gray-900 border-gray-300 shadow-lg scale-[1.02] z-20'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700 border-gray-300 hover:scale-[1.01] z-10'
                }
              `}
              style={{
                clipPath: activeTab === 'inventario' 
                  ? 'polygon(0 100%, 0 8%, 8% 0, 92% 0, 100% 8%, 100% 100%)'
                  : 'polygon(0 100%, 0 12%, 10% 0, 90% 0, 100% 12%, 100% 100%)'
              }}
            >
              <div className={`p-1.5 rounded-lg ${activeTab === 'inventario' ? 'bg-gradient-to-br from-black to-gray-900' : 'bg-gray-300'}`}>
                <Package size={16} strokeWidth={2.5} className={activeTab === 'inventario' ? 'text-white' : 'text-gray-600'} />
              </div>
              <span>Inventario</span>
            </button>
          </div>
        </div>

        {/* CONTENEDOR TIPO CARPETA */}
        <div className="bg-white border-2 border-gray-300 rounded-tr-xl rounded-br-xl rounded-bl-xl shadow-xl relative" style={{ marginTop: '-1px' }}>
          {/* Contenido según Tab Activo */}
          {activeTab === 'ventas' ? (
            <div className="p-4 sm:p-6">
              <div className="flex items-center gap-2 sm:gap-3 mb-4">
                <div className="p-2 bg-green-100 rounded-xl">
                  <ShoppingCart className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-sm sm:text-base font-black text-gray-900">Ventas Recientes</h2>
                  <p className="text-xs text-gray-600">{ventasHoy} hoy • {ventasMesFormateado} del mes</p>
                </div>
              </div>

              <div className="max-h-[500px] overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                {!actividades?.ventas || actividades.ventas.length === 0 ? (
                  <div className="flex items-center justify-center text-center py-12 text-gray-500">
                    <div>
                      <ShoppingCart className="w-16 h-16 mx-auto mb-3 opacity-40" />
                      <p className="text-sm font-medium">Sin ventas</p>
                    </div>
                  </div>
                ) : (
                  actividades.ventas.map((venta) => (
                    <VentaActivityCard key={venta.id} venta={venta} />
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                
                {/* Alertas de Stock */}
                <div>
                  <div className="flex items-center gap-2 sm:gap-3 mb-4">
                    <div className="p-2 bg-red-100 rounded-xl">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm sm:text-base font-black text-gray-900">Alertas de Stock</h3>
                      <p className="text-xs text-gray-600">{alertasCriticas > 0 ? `${alertasCriticas} críticos` : 'Todo OK'}</p>
                    </div>
                  </div>

                  <div className="max-h-[500px] overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                    {!actividades?.stock || actividades.stock.filter(s => s.tipo === 'critico' || s.tipo === 'bajo').length === 0 ? (
                      <div className="flex items-center justify-center text-center py-12 text-gray-500">
                        <div>
                          <Package className="w-12 h-12 mx-auto mb-2 opacity-40" />
                          <p className="text-sm font-medium">Sin alertas</p>
                        </div>
                      </div>
                    ) : (
                      actividades.stock
                        .filter(s => s.tipo === 'critico' || s.tipo === 'bajo')
                        .map((stock) => <StockActivityCard key={stock.id} stock={stock} />)
                    )}
                  </div>
                </div>

                {/* Actividad de Productos */}
                <div>
                  <div className="flex items-center gap-2 sm:gap-3 mb-4">
                    <div className="p-2 bg-gray-100 rounded-xl">
                      <Package className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-sm sm:text-base font-black text-gray-900">Actividad Reciente</h2>
                      <p className="text-xs text-gray-600">{productosNuevos} nuevos • {productosEliminados} eliminados</p>
                    </div>
                  </div>

                  <div className="max-h-[500px] overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                    {productosActividad.length === 0 ? (
                      <div className="flex items-center justify-center text-center py-12 text-gray-500">
                        <div>
                          <Package className="w-12 h-12 mx-auto mb-2 opacity-40" />
                          <p className="text-sm font-medium">Sin movimientos</p>
                        </div>
                      </div>
                    ) : (
                      productosActividad.map((producto) => (
                        <ProductoActivityCard key={producto.id} producto={producto} />
                      ))
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};