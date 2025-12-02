// src/features/dashboard/api/api.ts
import api from '../../../api/api';
import type { Venta } from '../../sales/types';
import type { Product } from '../../products/types';
import type {
  DashboardStats,
  ActividadVenta,
  ActividadStock,
  ActividadProducto,
  ActividadesAgrupadas,
} from '../types/types';

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    try {
      const [productosResponse, ventasResponse] = await Promise.all([
        api.get('/productos'),
        api.get('/ventas'),
      ]);

      const productos: Product[] = productosResponse.data;
      const ventas: Venta[] = ventasResponse.data;

      const totalProductos = productos.filter(p => p.activo).length;
      const stockCritico = productos.filter(p => p.activo && p.stock < 5).length;

      const hoy = new Date();
      const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
      const ventasMesActual = ventas.filter(v => {
        const fechaVenta = new Date(v.createdAt);
        return fechaVenta >= inicioMes;
      });
      const totalVentasMes = ventasMesActual.reduce((sum, v) => sum + v.total, 0);

      const productosVendidos = new Map<number, { nombre: string; cantidad: number }>();
      ventasMesActual.forEach(venta => {
        venta.detalles.forEach(detalle => {
          const id = detalle.producto.id;
          const actual = productosVendidos.get(id) || { nombre: detalle.producto.nombre, cantidad: 0 };
          productosVendidos.set(id, { nombre: actual.nombre, cantidad: actual.cantidad + detalle.cantidad });
        });
      });

      let topProducto = 'Sin ventas';
      let maxCantidad = 0;
      productosVendidos.forEach((data) => {
        if (data.cantidad > maxCantidad) {
          maxCantidad = data.cantidad;
          topProducto = data.nombre;
        }
      });

      const inicioMesAnterior = new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1);
      const finMesAnterior = new Date(hoy.getFullYear(), hoy.getMonth(), 0);
      const ventasMesAnterior = ventas.filter(v => {
        const fechaVenta = new Date(v.createdAt);
        return fechaVenta >= inicioMesAnterior && fechaVenta <= finMesAnterior;
      });
      const totalVentasMesAnterior = ventasMesAnterior.reduce((sum, v) => sum + v.total, 0);

      const crecimiento = totalVentasMesAnterior > 0
        ? Math.round(((totalVentasMes - totalVentasMesAnterior) / totalVentasMesAnterior) * 100)
        : 0;

      const trendVentas = totalVentasMesAnterior > 0
        ? Math.round(((totalVentasMes - totalVentasMesAnterior) / totalVentasMesAnterior) * 100)
        : 0;

      return {
        totalProductos,
        ventasMes: totalVentasMes,
        stockCritico,
        topProducto,
        trends: {
          productos: 0,
          ventas: trendVentas,
          stockCritico: 0,
          crecimiento: crecimiento,
        },
      };
    } catch (error) {
      console.error('Error al calcular estadísticas:', error);
      throw error;
    }
  },

  async getActividadesAgrupadas(): Promise<ActividadesAgrupadas> {
    try {
      const [ventasResponse, productosResponse] = await Promise.all([
        api.get('/ventas'),
        api.get('/productos'),
      ]);

      const ventas: Venta[] = ventasResponse.data;
      const productos: Product[] = productosResponse.data;

      // VENTAS
      const actividadVentas: ActividadVenta[] = ventas
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5)
        .map(venta => {
          const primerProducto = venta.detalles[0]?.producto;
          const cantidadProductos = venta.detalles.reduce((sum, d) => sum + d.cantidad, 0);
          
          return {
            id: venta.id,
            titulo: `Venta #${venta.id}`,
            descripcion: primerProducto 
              ? `${primerProducto.nombre}${venta.detalles.length > 1 ? ` + ${venta.detalles.length - 1} más` : ''}`
              : `${cantidadProductos} productos`,
            monto: venta.total,
            fecha: venta.createdAt,
            nombreUsuario: venta.usuario.name,
          };
        });

      // STOCK
      const actividadStock: ActividadStock[] = [];
      const tresDiasAtras = new Date();
      tresDiasAtras.setDate(tresDiasAtras.getDate() - 3);

      const productosCriticos = productos
        .filter(p => p.activo && p.stock < 5 && p.stock > 0)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 3);

      productosCriticos.forEach(producto => {
        actividadStock.push({
          id: producto.id,
          tipo: 'critico',
          titulo: 'Stock Crítico',
          descripcion: `${producto.nombre} - ¡Solo ${producto.stock} ${producto.stock === 1 ? 'unidad' : 'unidades'}!`,
          stock: producto.stock,
          fecha: producto.createdAt,
        });
      });

      const productosBajos = productos
        .filter(p => p.activo && p.stock >= 5 && p.stock < 10)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 3);

      productosBajos.forEach(producto => {
        actividadStock.push({
          id: producto.id + 10000,
          tipo: 'bajo',
          titulo: 'Stock Bajo',
          descripcion: `${producto.nombre} - ${producto.stock} unidades disponibles`,
          stock: producto.stock,
          fecha: producto.createdAt,
        });
      });

      const productosNormales = productos
        .filter(p => p.activo && p.stock >= 10)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 2)
        .filter(p => new Date(p.createdAt) > tresDiasAtras);

      productosNormales.forEach(producto => {
        actividadStock.push({
          id: producto.id + 20000,
          tipo: 'normal',
          titulo: 'Stock Disponible',
          descripcion: `${producto.nombre} - ${producto.stock} unidades`,
          stock: producto.stock,
          fecha: producto.createdAt,
        });
      });

      actividadStock.sort((a, b) => {
        const order = { critico: 0, bajo: 1, normal: 2 };
        return order[a.tipo] - order[b.tipo];
      });

      // PRODUCTOS
      const actividadProductos: ActividadProducto[] = [];
      const hoy = new Date();
      const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
      const ventasMes = ventas.filter(v => new Date(v.createdAt) >= inicioMes);
      
      const productosVendidos = new Map<number, { producto: Product; cantidad: number }>();
      ventasMes.forEach(venta => {
        venta.detalles.forEach(detalle => {
          const id = detalle.producto.id;
          const productoCompleto = productos.find(p => p.id === id);
          if (productoCompleto) {
            const actual = productosVendidos.get(id) || { producto: productoCompleto, cantidad: 0 };
            productosVendidos.set(id, { producto: actual.producto, cantidad: actual.cantidad + detalle.cantidad });
          }
        });
      });

      const topVendidos = Array.from(productosVendidos.values())
        .sort((a, b) => b.cantidad - a.cantidad)
        .slice(0, 6);

        topVendidos.forEach((item) => {
          actividadProductos.push({
            id: item.producto.id + 40000,
            accion: 'top_vendido',
            titulo: item.producto.nombre,
            descripcion: `Top producto del mes`,
            cantidadVendida: item.cantidad,
            ventasMes: item.cantidad,
            precio: item.producto.precio,
            costo: item.producto.costo,       
            fecha: new Date().toISOString(),
          });
        });

      const productosNuevos = productos
        .filter(p => p.activo)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 3)
        .filter(p => new Date(p.createdAt) > tresDiasAtras);

      productosNuevos.forEach(producto => {
        actividadProductos.push({
          id: producto.id,
          accion: 'nuevo',
          titulo: 'Producto Nuevo',
          descripcion: `${producto.nombre} (${producto.stock} ${producto.stock === 1 ? 'unidad' : 'unidades'})`,
          stock: producto.stock,
          fecha: producto.createdAt,
        });
      });

      const productosEliminados = productos
        .filter(p => !p.activo)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 2);

      productosEliminados.forEach(producto => {
        actividadProductos.push({
          id: producto.id + 30000,
          accion: 'eliminado',
          titulo: 'Producto Desactivado',
          descripcion: producto.nombre,
          fecha: producto.createdAt,
        });
      });

      return {
        ventas: actividadVentas,
        stock: actividadStock.slice(0, 8),
        productos: actividadProductos.slice(0, 11),
      };
    } catch (error) {
      console.error('Error al obtener actividades agrupadas:', error);
      throw error;
    }
  },
};

// Re-exportar tipos
export type {
  DashboardStats,
  ActividadVenta,
  ActividadStock,
  ActividadProducto,
  ActividadesAgrupadas,
} from '../types/types';