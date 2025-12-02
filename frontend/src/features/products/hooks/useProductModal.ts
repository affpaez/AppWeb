import { useState } from 'react';
import type { Product } from '../types';

type ModalMode = 'create' | 'edit' | 'delete' | null;

export const useProductModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openCreate = () => {
    setMode('create');
    setSelectedProduct(null);
    setIsOpen(true);
  };

  const openEdit = (product: Product) => {
    setMode('edit');
    setSelectedProduct(product);
    setIsOpen(true);
  };

  const openDelete = (product: Product) => {
    setMode('delete');
    setSelectedProduct(product);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setMode(null);
      setSelectedProduct(null);
    }, 200); // Espera a que termine la animación
  };

  return {
    isOpen,
    mode,
    selectedProduct,
    openCreate,
    openEdit,
    openDelete,
    closeModal,
  };
};