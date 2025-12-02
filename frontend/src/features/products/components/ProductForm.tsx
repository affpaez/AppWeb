import { useState, useEffect } from 'react';
import type { Product, ProductFormData, Categoria } from '../types';
import { Button } from '../../../shared/components/ui/Button/Button';
import { ImageUploader } from '../../../shared/components/ui/ImageUploader/ImageUploader';

interface ProductFormProps {
  product?: Product | null;
  categories: Categoria[];
  onSubmit: (data: ProductFormData, imageFile: File | null) => void;
  onCancel: () => void;
  isLoading?: boolean;
  preselectedCategory?: string; 
}

export const ProductForm = ({
  product,
  categories,
  onSubmit,
  onCancel,
  isLoading,
  preselectedCategory 
}: ProductFormProps) => {

  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  // Obtener el ID de la categoría pre-seleccionada
  const getPreselectedCategoryId = () => {
    if (preselectedCategory) {
      const category = categories.find(cat => cat.nombre === preselectedCategory);
      return category?.id || 0;
    }
    return 0;
  };

  const [formData, setFormData] = useState<ProductFormData>({
    codigo: product?.codigo || '',
    nombre: product?.nombre || '',
    descripcion: product?.descripcion || '',
    categoriaId: product?.categoria?.id || getPreselectedCategoryId(), // ✅ MODIFICADO
    costo: product?.costo || 0,
    precio: product?.precio || 0,
    stock: product?.stock || 0,
    activo: product?.activo ?? true,
    imagen: product?.imagen,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Actualizar categoría si cambia preselectedCategory
  useEffect(() => {
    if (preselectedCategory && !product) {
      const categoryId = getPreselectedCategoryId();
      if (categoryId > 0) {
        setFormData(prev => ({ ...prev, categoriaId: categoryId }));
      }
    }
  }, [preselectedCategory, product, categories]); // Agregamos categories como dependencia

  // Función para manejar cambios en números decimales
  const handleDecimalChange = (field: 'costo' | 'precio', value: string) => {
    const numValue = value === '' ? 0 : parseFloat(value);
    setFormData(prev => ({
      ...prev,
      [field]: isNaN(numValue) ? 0 : numValue
    }));
  };

  // Función para manejar cambios en números enteros
  const handleIntChange = (field: 'stock' | 'categoriaId', value: string) => {
    const intValue = value === '' ? 0 : parseInt(value);
    setFormData(prev => ({
      ...prev,
      [field]: isNaN(intValue) ? 0 : intValue
    }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    // Validar código
    if (!formData.codigo.trim()) {
      newErrors.codigo = 'El código es requerido';
    } else if (formData.codigo.trim().length < 2) {
      newErrors.codigo = 'El código debe tener al menos 2 caracteres';
    }

    // Validar nombre
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    } else if (formData.nombre.trim().length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    // Validar categoría
    if (!formData.categoriaId || formData.categoriaId === 0) {
      newErrors.categoriaId = 'Selecciona una categoría';
    }

    // Validar costo (puede ser 0 pero no negativo)
    if (formData.costo < 0) {
      newErrors.costo = 'El costo no puede ser negativo';
    }

    // Validar precio
    if (formData.precio <= 0) {
      newErrors.precio = 'El precio debe ser mayor a 0';
    } else if (Number(formData.precio) < Number(formData.costo)) {
      newErrors.precio = 'El precio debe ser mayor o igual al costo';
    }

    // Validar stock
    if (formData.stock < 0) {
      newErrors.stock = 'El stock no puede ser negativo';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validar antes de enviar
    if (!validate()) {
      return;
    }

    // Preparar datos asegurando los tipos correctos
    const dataToSend: ProductFormData = {
      codigo: formData.codigo.trim(),
      nombre: formData.nombre.trim(),
      descripcion: formData.descripcion?.trim() || '',
      categoriaId: Number(formData.categoriaId),
      costo: Number(formData.costo),
      precio: Number(formData.precio),
      stock: Number(formData.stock),
      activo: Boolean(formData.activo),
      imagen: formData.imagen,
    };

    console.log('📤 Enviando datos al backend:', dataToSend);
    onSubmit(dataToSend, selectedImage);
  };

  // Cálculos para mostrar al usuario
  const profit = formData.precio - formData.costo;
  const margin = formData.costo > 0 ? (profit / formData.costo) * 100 : 0;

  const inputClass = "w-full px-2 py-1.5 text-sm border-b-2 border-gray-300 focus:border-blue-500 focus:outline-none bg-transparent transition-colors";
  const labelClass = "block text-xs font-medium text-gray-600 mb-0.5 uppercase tracking-wide";
  const errorClass = "text-xs text-red-500 mt-0.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-0">
      <div className="bg-white space-y-3">

        {/* Fila 1: Código y Categoría */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Código *</label>
            <input
              type="text"
              value={formData.codigo}
              onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
              placeholder="CER-001"
              className={`${inputClass} ${errors.codigo ? 'border-red-300' : ''}`}
              disabled={!!product}
            />
            {errors.codigo && <p className={errorClass}>{errors.codigo}</p>}
          </div>

          <div>
            <label className={labelClass}>
              Categoría *
              {/* Indicador visual si la categoría está pre-seleccionada */}
              {preselectedCategory && !product && (
                <span className="ml-1 text-[10px] font-semibold text-primary-600 bg-primary-50 px-1.5 py-0.5 rounded-full">
                  Pre-seleccionada
                </span>
              )}
            </label>
            <select
              value={formData.categoriaId}
              onChange={(e) => handleIntChange('categoriaId', e.target.value)}
              className={`${inputClass} ${errors.categoriaId ? 'border-red-300' : ''} ${preselectedCategory && !product ? 'bg-primary-50/30' : ''
                }`}
            >
              <option value="0">Seleccionar categoría</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
            {errors.categoriaId && <p className={errorClass}>{errors.categoriaId}</p>}
          </div>
        </div>

        {/* Fila 2: Nombre */}
        <div>
          <label className={labelClass}>Nombre del Producto *</label>
          <input
            type="text"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            placeholder="Ej: Cerradura Yale Premium"
            className={`${inputClass} ${errors.nombre ? 'border-red-300' : ''}`}
          />
          {errors.nombre && <p className={errorClass}>{errors.nombre}</p>}
        </div>

        {/* Fila 3: Descripción */}
        <div>
          <label className={labelClass}>Descripción</label>
          <input
            type="text"
            value={formData.descripcion || ''}
            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
            placeholder="Descripción breve del producto..."
            className={inputClass}
          />
        </div>

        {/* NUEVO: Selector de imagen */}
        <ImageUploader
          currentImage={formData.imagen}
          onImageSelected={setSelectedImage}
          label="Imagen del producto (opcional)"
        />

        {/* Línea divisoria */}
        <div className="border-t border-dashed border-gray-300 my-3" />

        {/* Fila 4: Costo, Precio, Stock */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className={labelClass}>Costo *</label>
            <div className="flex items-center">
              <span className="text-gray-500 text-sm mr-1">$</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.costo}
                onChange={(e) => handleDecimalChange('costo', e.target.value)}
                className={`${inputClass} ${errors.costo ? 'border-red-300' : ''}`}
              />
            </div>
            {errors.costo && <p className={errorClass}>{errors.costo}</p>}
          </div>

          <div>
            <label className={labelClass}>Precio *</label>
            <div className="flex items-center">
              <span className="text-gray-500 text-sm mr-1">$</span>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={formData.precio}
                onChange={(e) => handleDecimalChange('precio', e.target.value)}
                className={`${inputClass} ${errors.precio ? 'border-red-300' : ''}`}
              />
            </div>
            {errors.precio && <p className={errorClass}>{errors.precio}</p>}
          </div>

          <div>
            <label className={labelClass}>Stock *</label>
            <input
              type="number"
              min="0"
              value={formData.stock}
              onChange={(e) => handleIntChange('stock', e.target.value)}
              className={`${inputClass} ${errors.stock ? 'border-red-300' : ''}`}
            />
            {errors.stock && <p className={errorClass}>{errors.stock}</p>}
          </div>
        </div>

        {/* Cálculos automáticos */}
        {formData.costo >= 0 && formData.precio > 0 && (
          <div className="grid grid-cols-2 gap-3 bg-blue-50 rounded p-2 text-xs">
            <div>
              <span className="text-gray-600">Ganancia:</span>
              <span className={`font-bold ml-1 ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${profit.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-gray-600">Margen:</span>
              <span className={`font-bold ml-1 ${margin >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                {margin.toFixed(1)}%
              </span>
            </div>
          </div>
        )}

        {/* Checkbox estado */}
        <label className="flex items-center gap-2 cursor-pointer py-1">
          <input
            type="checkbox"
            checked={formData.activo}
            onChange={(e) => setFormData({ ...formData, activo: e.target.checked })}
            className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-1"
          />
          <span className="text-xs font-medium text-gray-700">Producto activo</span>
        </label>
      </div>

      {/* Botones */}
      <div className="flex gap-2 pt-3 mt-3 border-t border-gray-200">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          size="sm"
          className="flex-1"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={isLoading}
          size="sm"
          className="flex-1"
        >
          {isLoading ? 'Guardando...' : product ? 'Guardar' : 'Crear'}
        </Button>
      </div>
    </form>
  );
};