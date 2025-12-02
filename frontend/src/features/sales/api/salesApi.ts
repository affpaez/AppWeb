// src/features/sales/api/salesApi.ts

import api from '../../../api/api';
import type { Venta, CreateVentaDto } from '../types';

/**
 * Obtener historial completo de ventas (solo admin)
 */
export const getAllSales = async (): Promise<Venta[]> => {
  const response = await api.get('/ventas');
  return response.data;
};

/**
 * Obtener una venta específica por ID (solo admin)
 */
export const getSaleById = async (id: number): Promise<Venta> => {
  const response = await api.get(`/ventas/${id}`);
  return response.data;
};

/**
 * Obtener ventas de un usuario específico (solo admin)
 */
export const getSalesByUsuario = async (usuarioId: number): Promise<Venta[]> => {
  const response = await api.get(`/ventas/usuario/${usuarioId}`);
  return response.data;
};

/**
 * Crear una nueva venta (cliente o admin)
 */
export const createSale = async (data: CreateVentaDto): Promise<Venta> => {
  const response = await api.post('/ventas', data);
  return response.data;
};


/**
 * Obtener mis compras (usuario autenticado)
 */
export const getMyPurchases = async (): Promise<Venta[]> => {
  const response = await api.get('/ventas/mis-compras');
  return response.data;
};