import { Modal } from '../../../shared/components/ui/Modal/Modal';
import { ProductForm } from './ProductForm';
import type { Product, ProductFormData, Categoria } from '../types';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  categories: Categoria[]; 
  onSubmit: (data: ProductFormData, imageFile: File | null) => void; 
  isLoading?: boolean;
  preselectedCategory?: string; 
}

export const ProductFormModal = ({ 
  isOpen, 
  onClose, 
  product, 
  categories, 
  onSubmit,
  isLoading,
  preselectedCategory 
}: ProductFormModalProps) => {
  const title = product ? 'Editar Producto' : 'Nuevo Producto';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="lg">
      <ProductForm
        product={product}
        categories={categories}
        onSubmit={(data, imageFile) => onSubmit(data, imageFile)} // ✅ NUEVO
        onCancel={onClose}
        isLoading={isLoading}
        preselectedCategory={preselectedCategory} // Pasar al formulario
      />
    </Modal>
  );
};