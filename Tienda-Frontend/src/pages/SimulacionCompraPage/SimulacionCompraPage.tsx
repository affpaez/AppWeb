import { useState, useEffect } from 'react';
import { ShoppingCart, CheckCircle, AlertCircle, Plus, Minus } from 'lucide-react';
import { simulacionComprasService } from '../../shared/services/simulacionCompras';

interface Producto {
  id: number;
  nombre: string;
  codigo: string;
  precio: number;
  stock: number;
  imagen: string;
  categoria: any;
}

interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

export const SimulacionCompraPage = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [loading, setLoading] = useState(true);
  const [comprando, setComprando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'success' | 'error'; texto: string } | null>(null);

  // Cargar productos al iniciar
  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      setLoading(true);
      const data = await simulacionComprasService.obtenerProductos();
      setProductos(data.filter((p: Producto) => p.stock > 0));
    } catch (error) {
      setMensaje({ tipo: 'error', texto: 'Error al cargar productos' });
    } finally {
      setLoading(false);
    }
  };

  const agregarAlCarrito = (producto: Producto) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.producto.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.producto.id === producto.id && item.cantidad < producto.stock
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { producto, cantidad: 1 }];
    });
  };

  const actualizarCantidad = (productoId: number, cantidad: number) => {
    if (cantidad === 0) {
      setCarrito((prev) => prev.filter((item) => item.producto.id !== productoId));
    } else {
      setCarrito((prev) =>
        prev.map((item) =>
          item.producto.id === productoId ? { ...item, cantidad } : item
        )
      );
    }
  };

  const realizarCompra = async () => {
    if (carrito.length === 0) {
      setMensaje({ tipo: 'error', texto: 'El carrito está vacío' });
      return;
    }

    setComprando(true);
    setMensaje(null);

    try {
      const productosVenta = carrito.map((item) => ({
        productoId: item.producto.id,
        cantidad: item.cantidad,
      }));

      const resultado = await simulacionComprasService.realizarCompraSimulada(productosVenta);
      
      setMensaje({ 
        tipo: 'success', 
        texto: `¡Compra exitosa! Orden #${resultado.venta.id} - Total: $${resultado.venta.total}` 
      });
      
      // Limpiar carrito y recargar productos
      setCarrito([]);
      setTimeout(() => {
        cargarProductos();
        setMensaje(null);
      }, 3000);
      
    } catch (error: any) {
      setMensaje({ tipo: 'error', texto: error.message });
    } finally {
      setComprando(false);
    }
  };

  const total = carrito.reduce((sum, item) => sum + item.producto.precio * item.cantidad, 0);
  const cantidadItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            🎮 Simulador de Compras
          </h1>
          <p className="text-gray-600 text-sm">
            Simulación usando usuario: <span className="font-semibold">admin</span> - 
            Las compras se registran en el backend y actualizan el inventario automáticamente
          </p>
        </div>

        {/* Mensajes */}
        {mensaje && (
          <div className={`rounded-lg p-4 mb-6 flex items-center gap-3 ${
            mensaje.tipo === 'success' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}>
            {mensaje.tipo === 'success' ? (
              <CheckCircle className="w-6 h-6 text-green-600" />
            ) : (
              <AlertCircle className="w-6 h-6 text-red-600" />
            )}
            <p className={`font-medium ${mensaje.tipo === 'success' ? 'text-green-800' : 'text-red-800'}`}>
              {mensaje.texto}
            </p>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Lista de productos */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Productos Disponibles</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {productos.map((producto) => {
                const enCarrito = carrito.find((item) => item.producto.id === producto.id);
                return (
                  <div key={producto.id} className="bg-white rounded-lg border border-gray-200 p-4">
                    <div className="flex gap-4">
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="w-20 h-20 object-cover rounded-lg bg-gray-100"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm mb-1">
                          {producto.nombre}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">{producto.codigo}</p>
                        <p className="text-lg font-bold text-blue-600">${producto.precio.toFixed(2)}</p>
                        <p className="text-xs text-gray-500">Stock: {producto.stock}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => agregarAlCarrito(producto)}
                      disabled={enCarrito && enCarrito.cantidad >= producto.stock}
                      className="w-full mt-3 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <Plus size={16} />
                      {enCarrito ? `En carrito (${enCarrito.cantidad})` : 'Agregar'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carrito */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Carrito ({cantidadItems})
              </h2>

              {carrito.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Carrito vacío</p>
              ) : (
                <>
                  <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                    {carrito.map((item) => (
                      <div key={item.producto.id} className="border-b pb-3">
                        <p className="font-medium text-sm text-gray-900 mb-2">
                          {item.producto.nombre}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                            <button
                              onClick={() => actualizarCantidad(item.producto.id, item.cantidad - 1)}
                              className="p-1 hover:bg-gray-200 rounded"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold">
                              {item.cantidad}
                            </span>
                            <button
                              onClick={() => actualizarCantidad(item.producto.id, item.cantidad + 1)}
                              className="p-1 hover:bg-gray-200 rounded"
                              disabled={item.cantidad >= item.producto.stock}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <p className="text-sm font-semibold text-gray-800">
                            ${(item.producto.precio * item.cantidad).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 mb-4">
                    <div className="flex justify-between text-lg font-bold text-gray-900">
                      <span>Total</span>
                      <span className="text-blue-600">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={realizarCompra}
                    disabled={comprando}
                    className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {comprando ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Procesando...
                      </>
                    ) : (
                      <>
                        <CheckCircle size={20} />
                        Simular Compra
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
