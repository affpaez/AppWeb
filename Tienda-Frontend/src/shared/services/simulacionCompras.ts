import axios from 'axios';

const API_URL = 'http://localhost:3000';

// Credenciales del administrador para simulaciones
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
};

/**
 * Servicio para simular compras usando el usuario administrador
 */
export const simulacionComprasService = {
  /**
   * Realiza una compra simulada
   * 1. Hace login como admin
   * 2. Registra la venta en el backend
   * 3. El backend automáticamente descuenta el inventario
   */
  async realizarCompraSimulada(productos: { productoId: number; cantidad: number }[]) {
    try {
      // 1. Login como administrador
      const loginResponse = await axios.post(`${API_URL}/auth/login`, ADMIN_CREDENTIALS);
      const token = loginResponse.data.access_token;

      // 2. Crear la venta
      const ventaResponse = await axios.post(
        `${API_URL}/ventas`,
        { productos },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return {
        success: true,
        venta: ventaResponse.data,
        message: 'Compra registrada exitosamente',
      };
    } catch (error: any) {
      console.error('Error en compra simulada:', error);
      
      if (error.response?.status === 400) {
        throw new Error(error.response.data.message || 'Stock insuficiente');
      }
      
      throw new Error('Error al procesar la compra simulada');
    }
  },

  /**
   * Obtiene todos los productos disponibles
   */
  async obtenerProductos() {
    try {
      const response = await axios.get(`${API_URL}/productos`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener productos:', error);
      throw new Error('No se pudieron cargar los productos');
    }
  },
};
