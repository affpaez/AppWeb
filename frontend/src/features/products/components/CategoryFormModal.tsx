import { Modal } from '../../../shared/components/ui/Modal/Modal';
import { CategoryForm } from './CategoryForm';

interface CategoryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { nombre: string; descripcion: string }) => void;
  isLoading?: boolean;
}

export const CategoryFormModal = ({ isOpen, onClose, onSubmit, isLoading }: CategoryFormModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nueva Categoría" size="sm">
      <CategoryForm
        onSubmit={onSubmit}
        onCancel={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
};
