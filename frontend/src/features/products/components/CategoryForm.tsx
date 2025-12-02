import { useState } from 'react';
import { Button } from '../../../shared/components/ui/Button/Button';

interface CategoryFormProps {
  onSubmit: (data: { nombre: string; descripcion: string }) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const CategoryForm = ({ onSubmit, onCancel, isLoading }: CategoryFormProps) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'Requerido';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  // Estilo base de input tipo papel
  const inputClass = "w-full px-2 py-1.5 text-sm border-b-2 border-gray-300 focus:border-blue-500 focus:outline-none bg-transparent transition-colors";
  const labelClass = "block text-xs font-medium text-gray-600 mb-0.5 uppercase tracking-wide";

  return (
    <form onSubmit={handleSubmit} className="space-y-0">
      <div className="bg-white space-y-3">
        
        {/* Nombre de la categoría */}
        <div>
          <label className={labelClass}>Nombre de la Categoría *</label>
          <input
            type="text"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            placeholder="Ej: Herramientas"
            className={inputClass}
            disabled={isLoading}
          />
          {errors.nombre && <p className="text-xs text-red-500 mt-0.5">{errors.nombre}</p>}
        </div>

        {/* Descripción */}
        <div>
          <label className={labelClass}>Descripción</label>
          <input
            type="text"
            value={formData.descripcion}
            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
            placeholder="Descripción breve de la categoría..."
            className={inputClass}
            disabled={isLoading}
          />
        </div>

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
          {isLoading ? 'Guardando...' : 'Crear Categoría'}
        </Button>
      </div>
    </form>
  );
};