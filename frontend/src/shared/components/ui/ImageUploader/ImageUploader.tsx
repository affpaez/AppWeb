import { useState, type ChangeEvent } from 'react';

interface ImageUploaderProps {
  currentImage?: string | null;
  onImageSelected: (file: File | null) => void;
  label?: string;
}

export const ImageUploader = ({ 
  currentImage, 
  onImageSelected, 
  label = "Imagen del producto" 
}: ImageUploaderProps) => {
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    
    if (!file) {
      setPreview(null);
      onImageSelected(null);
      return;
    }

    // Validar tipo
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setError('Formato no válido. Usa JPG, PNG o WEBP');
      return;
    }

    // Validar tamaño
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setError('La imagen no puede exceder 5MB');
      return;
    }

    setError(null);

    // Preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    onImageSelected(file);
  };

  const handleRemove = () => {
    setPreview(null);
    setError(null);
    onImageSelected(null);
    
    const input = document.getElementById('image-input') as HTMLInputElement;
    if (input) input.value = '';
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide">
        {label}
      </label>
      
      {preview ? (
        <div className="relative">
          <img 
            src={preview} 
            alt="Preview" 
            className="w-full h-32 object-cover rounded-lg border-2 border-gray-300"
          />
          <button 
            type="button" 
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 transition-colors text-xs"
          >
            ✕
          </button>
        </div>
      ) : (
        <label 
          htmlFor="image-input" 
          className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
        >
          <div className="text-center">
            <p className="text-sm text-gray-500">Click para seleccionar</p>
            <p className="text-xs text-gray-400 mt-1">JPG, PNG o WEBP (máx. 5MB)</p>
          </div>
          <input
            id="image-input"
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
};