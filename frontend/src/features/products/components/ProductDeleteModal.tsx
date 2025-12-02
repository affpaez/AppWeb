import { AlertTriangle } from 'lucide-react';
import { Modal } from '../../../shared/components/ui/Modal/Modal';
import { Button } from '../../../shared/components/ui/Button/Button';
import type { Product } from '../types';

interface ProductDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onConfirm: () => void;
  isLoading?: boolean;
}

export const ProductDeleteModal = ({ isOpen, onClose, product, onConfirm, isLoading }: ProductDeleteModalProps) => {
  if (!product) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Eliminar Producto" size="sm">
      <div className="space-y-4">
        {/* Warning Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle size={32} className="text-red-600" />
          </div>
        </div>

        {/* Message */}
        <div className="text-center">
          <p className="text-gray-700 mb-2">
            ¿Estás seguro que deseas eliminar el producto?
          </p>
          <p className="font-semibold text-gray-900 text-lg">
            {product.nombre}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Código: {product.codigo}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Se eliminaran {product.stock} productos del registro
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm text-red-800 text-center">
            Esta acción no se puede deshacer
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col-reverse sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            fullWidth
          >
            Cancelar
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
            disabled={isLoading}
            fullWidth
            className="bg-red-600 hover:bg-red-700"
          >
            {isLoading ? 'Eliminando...' : 'Eliminar Producto'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};