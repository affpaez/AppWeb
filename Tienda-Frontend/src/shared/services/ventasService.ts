import api from '../api/axios';

interface ProductoVenta {
  productoId: number;
  cantidad: number;
}

interface CreateVentaDto {
  productos: ProductoVenta[];
}

interface VentaResponse {
  id: number;
  total: number;
  createdAt: string;
  usuario: {
    id: number;
    username: string;
  };
  detalles: Array<{
    id: number;
    cantidad: number;
    precioUnitario: number;
    subtotal: number;
    producto: {
      id: number;
      nombre: string;
      codigo: string;
    };
  }>;
}

export const ventasService = {
  async crearVenta(productos: ProductoVenta[], token: string): Promise<VentaResponse> {
    try {
      const response = await api.post<VentaResponse>(
        '/ventas',
        { productos },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      console.error('Error al crear venta:', error);
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error('Error al procesar la compra');
    }
  },
};
