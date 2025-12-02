import { useState } from 'react';
import { Plus, Package, FolderOpen, Search, LayoutGrid, List, ArrowLeft, Loader2, Settings } from 'lucide-react';
import { ProductsTabContent } from '../components/ProductsTabContent';
import { CategoriesTabContent } from '../components/CategoriesTabContent';
import { SettingsTabContent } from '../components/SettingsTabContent';
import { ProductFormModal } from '../components/ProductFormModal';
import { ProductDeleteModal } from '../components/ProductDeleteModal';
import { CategoryFormModal } from '../components/CategoryFormModal';
import { useProductModal } from '../hooks/useProductModal';
import { useProducts } from '../hooks/useProducts';
import { useStockSettings } from '../hooks/useStockSettings';
import type { ProductFormData } from '../types';

type TabType = 'products' | 'categories' | 'settings';
type ViewMode = 'grid' | 'list';

export const ProductsPage = () => {
  const [activeTab, setActiveTab] = useState<TabType>('products');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [preselectedCategory, setPreselectedCategory] = useState<string | undefined>(undefined);

  // Hook de configuración de stock
  const { settings, updateSettings, resetSettings } = useStockSettings();

  // Hook de modales (UI)
  const {
    isOpen,
    mode,
    selectedProduct,
    openCreate,
    openEdit,
    openDelete,
    closeModal,
  } = useProductModal();

  // Hook unificado con datos y CRUD
  const {
    products,
    categories,
    isLoading,
    error,
    createProduct,
    updateProduct,
    deleteProduct,
    createCategory,
    deleteCategory,
  } = useProducts();

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
  };

  // Crear producto con categoría pre-seleccionada
  const handleCreateProductWithCategory = (categoryName?: string) => {
    setPreselectedCategory(categoryName);
    openCreate();
  };

  // Limpiar categoría pre-seleccionada al cerrar modal
  const handleCloseModal = () => {
    setPreselectedCategory(undefined);
    closeModal();
  };

  // Manejar creación/edición de producto
  const handleSubmitProduct = async (data: ProductFormData, imageFile: File | null) => {
    setIsSaving(true);
    try {
      if (mode === 'create') {
        await createProduct(data, imageFile); 
        console.log('✅ Producto creado exitosamente');
      } else if (mode === 'edit' && selectedProduct) {
        await updateProduct(selectedProduct.id, data, imageFile); 
        console.log('✅ Producto actualizado exitosamente');
      }
      handleCloseModal();
    } catch (error) {
      console.error('❌ Error al guardar producto:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Manejar eliminación de producto
  const handleDeleteProduct = async () => {
    if (selectedProduct) {
      setIsSaving(true);
      try {
        await deleteProduct(selectedProduct.id);
        console.log('✅ Producto eliminado exitosamente');
        closeModal();
      } catch (error) {
        console.error('❌ Error al eliminar producto:', error);
      } finally {
        setIsSaving(false);
      }
    }
  };

  // Manejar creación de categoría
  const handleCreateCategory = () => {
    setShowCategoryModal(true);
  };

  const handleSubmitCategory = async (data: { nombre: string; descripcion: string }) => {
    setIsSaving(true);
    try {
      await createCategory(data);
      console.log('✅ Categoría creada correctamente');
      setShowCategoryModal(false);
      setActiveTab('categories');
    } catch (error) {
      console.error('❌ Error al crear categoría:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Manejar eliminación de categoría
  const handleDeleteCategory = async (categoryId: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta categoría? Esta acción no se puede deshacer.')) {
      setIsSaving(true);
      try {
        await deleteCategory(categoryId);
        console.log('✅ Categoría eliminada correctamente');
      } catch (error) {
        console.error('❌ Error al eliminar categoría:', error);
        alert('No se pudo eliminar la categoría. Puede que tenga productos asignados.');
      } finally {
        setIsSaving(false);
      }
    }
  };

  return (
    <>
      <div className="h-full flex flex-col">
        {/* Tabs Container */}
        <div className="rounded-xl flex flex-col h-full shadow-sm">
          {/* Tabs Header */}
          <div className="bg-transparent flex-shrink-0">
            <div className="flex items-end px-2 pt-1 pb-0">
              <div className="flex items-center gap-2">
                {/* Tab: Productos */}
                <button
                  onClick={() => setActiveTab('products')}
                  className={`
                    relative px-4 sm:px-6 py-2.5 rounded-t-lg font-bold text-xs transition-all duration-200
                    flex items-center gap-2 border-2
                    ${activeTab === 'products'
                      ? 'bg-white text-gray-900 border-t-2 border-x-2 border-gray-300 border-b-white -mb-[2px] shadow-md scale-105 z-10'
                      : 'bg-white/80 text-gray-500 hover:bg-white hover:text-gray-700 border-gray-200 hover:border-gray-300 hover:scale-[1.02]'
                    }
                  `}
                >
                  <div className={`p-1 rounded ${activeTab === 'products' ? 'bg-gradient-to-br from-black to-gray-900' : 'bg-gray-100'}`}>
                    <Package size={14} strokeWidth={2.5} className={activeTab === 'products' ? 'text-white' : 'text-gray-600'} />
                  </div>
                  <span>Productos</span>
                </button>

                {/* Tab: Categorías */}
                <button
                  onClick={() => {
                    setActiveTab('categories');
                    setSelectedCategory(null);
                  }}
                  className={`
                    relative px-4 sm:px-6 py-2.5 rounded-t-lg font-bold text-xs transition-all duration-200
                    flex items-center gap-2 border-2
                    ${activeTab === 'categories'
                      ? 'bg-white text-gray-900 border-t-2 border-x-2 border-gray-300 border-b-white -mb-[2px] shadow-md scale-105 z-10'
                      : 'bg-white/80 text-gray-500 hover:bg-white hover:text-gray-700 border-gray-200 hover:border-gray-300 hover:scale-[1.02]'
                    }
                  `}
                >
                  <div className={`p-1 rounded ${activeTab === 'categories' ? 'bg-gradient-to-br from-black to-gray-900' : 'bg-gray-100'}`}>
                    <FolderOpen size={14} strokeWidth={2.5} className={activeTab === 'categories' ? 'text-white' : 'text-gray-600'} />
                  </div>
                  <span>Categorías</span>
                </button>

                {/* Tab: Configuración */}
                <button
                  onClick={() => {
                    setActiveTab('settings');
                    setSelectedCategory(null);
                  }}
                  className={`
                    relative px-4 sm:px-6 py-2.5 rounded-t-lg font-bold text-xs transition-all duration-200
                    flex items-center gap-2 border-2
                    ${activeTab === 'settings'
                      ? 'bg-white text-gray-900 border-t-2 border-x-2 border-gray-300 border-b-white -mb-[2px] shadow-md scale-105 z-10'
                      : 'bg-white/80 text-gray-500 hover:bg-white hover:text-gray-700 border-gray-200 hover:border-gray-300 hover:scale-[1.02]'
                    }
                  `}
                >
                  <div className={`p-1 rounded ${activeTab === 'settings' ? 'bg-gradient-to-br from-black to-gray-900' : 'bg-gray-100'}`}>
                    <Settings size={14} strokeWidth={2.5} className={activeTab === 'settings' ? 'text-white' : 'text-gray-600'} />
                  </div>
                  <span>Configuración</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tab Content Container */}
          <div className="flex-1 bg-white border-2 border-gray-200 rounded-b-xl rounded-tr-xl flex flex-col overflow-hidden shadow-sm">
            {/* Barra de acciones - Solo para productos y categorías */}
            {activeTab !== 'settings' && (
              <div className="flex-shrink-0 p-4 border-b-2 border-gray-200 bg-gradient-to-r from-gray-50 to-white">
                {activeTab === 'products' ? (
                  // Controles de Productos
                  <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                    {/* Search Input */}
                    <div className="flex-1 max-w-md relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <Search size={16} strokeWidth={2.5} />
                      </div>
                      <input
                        type="text"
                        placeholder="Buscar productos..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900/20 focus:border-gray-900 transition-all font-medium"
                      />
                    </div>

                    {/* Botones de Vista y Nuevo Producto */}
                    <div className="flex items-center gap-2">
                      {/* View Mode Buttons */}
                      <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 border-2 border-gray-200">
                        <button
                          onClick={() => setViewMode('grid')}
                          className={`
                            p-2 rounded-lg transition-all duration-200
                            ${viewMode === 'grid'
                              ? 'bg-gradient-to-br from-black to-gray-900 text-white shadow-md'
                              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                            }
                          `}
                          title="Vista de cuadrícula"
                        >
                          <LayoutGrid size={16} strokeWidth={2.5} />
                        </button>
                        <button
                          onClick={() => setViewMode('list')}
                          className={`
                            p-2 rounded-lg transition-all duration-200
                            ${viewMode === 'list'
                              ? 'bg-gradient-to-br from-black to-gray-900 text-white shadow-md'
                              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                            }
                          `}
                          title="Vista de lista"
                        >
                          <List size={16} strokeWidth={2.5} />
                        </button>
                      </div>

                      {/* Add Button */}
                      <button
                        onClick={openCreate}
                        className="px-4 py-2.5 bg-gradient-to-br from-black to-gray-900 text-white text-sm font-black rounded-xl hover:from-gray-900 hover:to-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap flex items-center justify-center gap-2"
                      >
                        <Plus size={16} strokeWidth={2.5} />
                        <span>Nuevo Producto</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  // Controles de Categorías
                  <div className="flex items-center justify-between">
                    {selectedCategory ? (
                      <div className="flex items-center gap-3 flex-1">
                        <button
                          onClick={handleBackToCategories}
                          className="p-2.5 hover:bg-gray-100 rounded-xl transition-all duration-200 hover:scale-105 border-2 border-gray-200 hover:border-gray-900"
                          title="Volver a categorías"
                        >
                          <ArrowLeft size={18} className="text-gray-900" strokeWidth={2.5} />
                        </button>
                        <div className="flex-1">
                          <h3 className="text-lg font-black text-gray-900">{selectedCategory}</h3>
                          <p className="text-xs text-gray-600 font-medium">Productos en esta categoría</p>
                        </div>

                        {/* Selector de vista DENTRO de categoría */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 border-2 border-gray-200">
                            <button
                              onClick={() => setViewMode('grid')}
                              className={`
                                p-2 rounded-lg transition-all duration-200
                                ${viewMode === 'grid'
                                  ? 'bg-gradient-to-br from-black to-gray-900 text-white shadow-md'
                                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                                }
                              `}
                              title="Vista de cuadrícula"
                            >
                              <LayoutGrid size={16} strokeWidth={2.5} />
                            </button>
                            <button
                              onClick={() => setViewMode('list')}
                              className={`
                                p-2 rounded-lg transition-all duration-200
                                ${viewMode === 'list'
                                  ? 'bg-gradient-to-br from-black to-gray-900 text-white shadow-md'
                                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                                }
                              `}
                              title="Vista de lista"
                            >
                              <List size={16} strokeWidth={2.5} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="p-2.5 bg-gradient-to-br from-black to-gray-900 rounded-xl shadow-md">
                          <FolderOpen size={20} className="text-white" strokeWidth={2.5} />
                        </div>
                        <div>
                          <h3 className="text-base font-black text-gray-900">Categorías</h3>
                          <p className="text-xs text-gray-600 font-medium">{categories.length} categorías registradas</p>
                        </div>
                      </div>
                    )}

                    {/* Botón Nueva Categoría */}
                    {!selectedCategory && (
                      <button
                        onClick={handleCreateCategory}
                        className="px-4 py-2.5 bg-gradient-to-br from-black to-gray-900 text-white text-sm font-black rounded-xl hover:from-gray-900 hover:to-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap flex items-center justify-center gap-2"
                      >
                        <Plus size={16} strokeWidth={2.5} />
                        <span>Nueva Categoría</span>
                      </button>
                    )}

                    {/* Botón Agregar Producto (cuando hay categoría seleccionada) */}
                    {selectedCategory && (
                      <button
                        onClick={() => handleCreateProductWithCategory(selectedCategory)}
                        className="px-4 py-2.5 bg-gradient-to-br from-black to-gray-900 text-white text-sm font-black rounded-xl hover:from-gray-900 hover:to-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap flex items-center justify-center gap-2 ml-2"
                      >
                        <Plus size={16} strokeWidth={2.5} />
                        <span>Agregar Producto</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Línea decorativa */}
                <div className="mt-3 h-0.5 bg-gradient-to-r from-gray-900/0 via-gray-900/30 to-gray-900/0" />
              </div>
            )}

            {/* Contenido SCROLLEABLE */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="p-4 sm:p-6">
                {/* Estado de carga */}
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-16">
                    <Loader2 size={40} className="text-gray-900 animate-spin mb-4" strokeWidth={2.5} />
                    <p className="text-gray-600 font-medium">Cargando productos...</p>
                  </div>
                ) : error ? (
                  <div className="flex flex-col items-center justify-center py-16">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-red-100 flex items-center justify-center border-2 border-red-200">
                      <Package size={40} className="text-red-600" strokeWidth={2} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Error al cargar</h3>
                    <p className="text-red-600">{error}</p>
                  </div>
                ) : (
                  <>
                    {activeTab === 'products' && (
                      <ProductsTabContent
                        searchQuery={searchQuery}
                        viewMode={viewMode}
                        products={products}
                        onEdit={openEdit}
                        onDelete={openDelete}
                        criticalThreshold={settings.criticalThreshold}
                        lowThreshold={settings.lowThreshold}
                        minProfitMargin={settings.minProfitMargin}
                      />
                    )}
                    {activeTab === 'categories' && (
                      <CategoriesTabContent
                        onSelectCategory={handleCategorySelect}
                        selectedCategory={selectedCategory}
                        viewMode={viewMode}
                        products={products}
                        categories={categories}
                        onEdit={openEdit}
                        onDelete={openDelete}
                        onDeleteCategory={handleDeleteCategory}
                        onCreateProduct={handleCreateProductWithCategory}
                        criticalThreshold={settings.criticalThreshold}
                        lowThreshold={settings.lowThreshold}
                        minProfitMargin={settings.minProfitMargin}
                      />
                    )}
                    {activeTab === 'settings' && (
                      <SettingsTabContent
                        settings={settings}
                        onUpdate={updateSettings}
                        onReset={resetSettings}
                      />
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Productos */}
      {(mode === 'create' || mode === 'edit') && (
        <ProductFormModal
          isOpen={isOpen}
          onClose={handleCloseModal}
          product={selectedProduct}
          categories={categories}
          onSubmit={handleSubmitProduct}
          isLoading={isSaving}
          preselectedCategory={preselectedCategory}
        />
      )}

      {/* Modal de Eliminar Producto */}
      {mode === 'delete' && selectedProduct && (
        <ProductDeleteModal
          isOpen={isOpen}
          onClose={closeModal}
          product={selectedProduct}
          onConfirm={handleDeleteProduct}
        />
      )}

      {/* Modal de Nueva Categoría */}
      <CategoryFormModal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        onSubmit={handleSubmitCategory}
        isLoading={isSaving}
      />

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
    </>
  );
};