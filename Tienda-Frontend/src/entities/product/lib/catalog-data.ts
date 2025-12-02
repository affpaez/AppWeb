import type { Product } from '../model/types';

export const catalogProducts: Product[] = [
  {
    id: '1',
    codigo: 'CER-001',
    categoria: 'Cerraduras',
    nombre: 'Cerradura Yale Premium',
    precio: 1250.00,
    stock: 15,
    descripcion: 'Cerradura de alta seguridad con cilindro europeo de 5 pines. Sistema anti-ganzúa y anti-bumping. Ideal para puertas principales de hogares y negocios.',
    imagen: 'https://cdn.homedepot.com.mx/productos/169959/169959-a2.jpg',
    estado: 'activo',
  },
  {
    id: '2',
    codigo: 'LLA-002',
    categoria: 'Llaves',
    nombre: 'Llave de Seguridad Maestra',
    precio: 85.00,
    stock: 150,
    descripcion: 'Llave codificada de alta seguridad para sistemas maestros. Fabricada en acero templado con acabado niquelado. Duplicación controlada.',
    imagen: 'https://http2.mlstatic.com/D_821380-MLM85517331158_062025-C.jpg',
    estado: 'activo',
  },
  {
    id: '3',
    codigo: 'CAN-003',
    categoria: 'Candados',
    nombre: 'Candado Abloy PL362',
    precio: 950.00,
    stock: 25,
    descripcion: 'Candado de acero inoxidable resistente a la intemperie. Arco reforzado de 12mm. Certificación grado 6. Perfecto para uso exterior.',
    imagen: 'https://m.media-amazon.com/images/I/81LClXPWkhL.jpg',
    estado: 'activo',
  },
  {
    id: '4',
    codigo: 'CHA-004',
    categoria: 'Chapas',
    nombre: 'Chapa Electrónica SmartLock',
    precio: 3500.00,
    stock: 8,
    descripcion: 'Chapa inteligente con apertura por tarjeta RFID, código PIN y Bluetooth. App móvil incluida. Batería de larga duración y respaldo mecánico.',
    imagen: 'https://cdn.homedepot.com.mx/productos/154272/154272-d.jpg',
    estado: 'activo',
  },
  {
    id: '5',
    codigo: 'BIS-005',
    categoria: 'Bisagras',
    nombre: 'Bisagra de Puerta Industrial',
    precio: 180.00,
    stock: 45,
    descripcion: 'Bisagra reforzada para puertas pesadas de uso industrial. Acero galvanizado. Capacidad de carga hasta 150kg. Rodamientos de bolas.',
    imagen: 'https://m.media-amazon.com/images/I/51TasnjTwoL.jpg',
    estado: 'activo',
  },
  {
    id: '6',
    codigo: 'HER-006',
    categoria: 'Herrajes',
    nombre: 'Manija de Acero Inoxidable',
    precio: 320.00,
    stock: 30,
    descripcion: 'Manija ergonómica con acabado pulido espejo. Acero inoxidable 304. Diseño moderno y elegante. Incluye tornillería de instalación.',
    imagen: 'https://cdn.homedepot.com.mx/productos/140104/140104-d.jpg',
    estado: 'activo',
  },
  {
    id: '7',
    codigo: 'CIL-007',
    categoria: 'Cilindros',
    nombre: 'Cilindro Europeo 30/30',
    precio: 450.00,
    stock: 40,
    descripcion: 'Cilindro de seguridad con 5 pines y llave reversible. Sistema anti-extracción y anti-rotura. Compatible con cerraduras estándar europeas.',
    imagen: 'https://m.media-amazon.com/images/I/41jkVO7XqXL.jpg',
    estado: 'activo',
  },
  {
    id: '8',
    codigo: 'CER-008',
    categoria: 'Cerraduras',
    nombre: 'Cerradura Multipunto Blindada',
    precio: 4800.00,
    stock: 6,
    descripcion: 'Sistema de cierre de 5 puntos para puertas acorazadas. Máxima seguridad certificada. Incluye cilindro de alta seguridad y manijas reforzadas.',
    imagen: 'https://urgil24.es/wp-content/uploads/2016/09/como-se-instala-una-cerradura-multipunto.jpg',
    estado: 'activo',
  },
  {
    id: '9',
    codigo: 'CAN-009',
    categoria: 'Candados',
    nombre: 'Candado de Combinación Master Lock',
    precio: 180.00,
    stock: 78,
    descripcion: 'Candado de 4 dígitos recodificable con cuerpo de latón macizo. Arco de acero endurecido. Resistente al agua y corrosión.',
    imagen: 'https://tomason.com.mx/wp-content/uploads/2019/02/MAS-175D.jpg',
    estado: 'activo',
  },
  {
    id: '10',
    codigo: 'CER-010',
    categoria: 'Cerraduras',
    nombre: 'Cerradura Electromagnética',
    precio: 2850.00,
    stock: 12,
    descripcion: 'Cerradura electromagnética de 280kg de fuerza. Control de acceso por tarjeta o teclado. Ideal para oficinas y áreas de seguridad.',
    imagen: 'https://mopecsecurity.com/wp-content/uploads/2023/06/CerraduraElectromagnetica.jpg',
    estado: 'activo',
  },
  {
    id: '11',
    codigo: 'HER-011',
    categoria: 'Herrajes',
    nombre: 'Kit de Herrajes para Puerta Corrediza',
    precio: 1450.00,
    stock: 18,
    descripcion: 'Kit completo de herrajes para puerta corrediza hasta 100kg. Incluye rieles, rodamientos, guías y tornillería. Instalación sencilla.',
    imagen: 'https://m.media-amazon.com/images/I/61a0yPB+qNL.jpg',
    estado: 'activo',
  },
  {
    id: '12',
    codigo: 'CAN-012',
    categoria: 'Candados',
    nombre: 'Candado de Arco Largo 50mm',
    precio: 280.00,
    stock: 55,
    descripcion: 'Candado con arco largo de 50mm en acero templado. Cuerpo de latón resistente. Ideal para bodegas, portones y almacenes.',
    imagen: 'https://m.media-amazon.com/images/I/71U6ogMcakL.jpg',
    estado: 'activo',
  },
  {
    id: '13',
    codigo: 'CHA-013',
    categoria: 'Chapas',
    nombre: 'Chapa para Puerta de Baño',
    precio: 420.00,
    stock: 65,
    descripcion: 'Chapa de privacidad para baño con indicador de ocupado/libre. Apertura de emergencia exterior. Acabado cromado brillante.',
    imagen: 'https://www.elgrantlapalero.com/media/catalog/product/p/h/ph145.jpg',
    estado: 'activo',
  },
  {
    id: '14',
    codigo: 'CIL-014',
    categoria: 'Cilindros',
    nombre: 'Cilindro de Alta Seguridad 40/40',
    precio: 850.00,
    stock: 22,
    descripcion: 'Cilindro con sistema de seguridad avanzado de 6 pines. Llave de puntos con registro. Certificado anti-bumping y anti-ganzúa.',
    imagen: 'https://www.elgrantlapalero.com/media/catalog/product/cache/12e7ea53e5a35d1c8398c84cd286e4ad/i/c/ico537j.jpg',
    estado: 'activo',
  },
  {
    id: '15',
    codigo: 'BIS-015',
    categoria: 'Bisagras',
    nombre: 'Bisagra Oculta para Mueble',
    precio: 95.00,
    stock: 120,
    descripcion: 'Bisagra oculta de cierre suave para puertas de muebles. Apertura 110°. Sistema de ajuste tridimensional. Incluye clips de montaje.',
    imagen: 'https://cdn.homedepot.com.mx/productos/605135/605135-d.jpg',
    estado: 'activo',
  },
];

export const getProductsByCategory = (categoria: string): Product[] => {
  return catalogProducts.filter(product => 
    product.categoria.toLowerCase() === categoria.toLowerCase() && 
    product.estado === 'activo'
  );
};

export const getProductById = (id: string): Product | undefined => {
  return catalogProducts.find(product => product.id === id);
};

export const getCategories = (): string[] => {
  return [...new Set(catalogProducts.map(p => p.categoria))];
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return catalogProducts.filter(product => 
    product.estado === 'activo' && (
      product.nombre.toLowerCase().includes(lowercaseQuery) ||
      product.descripcion.toLowerCase().includes(lowercaseQuery) ||
      product.codigo.toLowerCase().includes(lowercaseQuery) ||
      product.categoria.toLowerCase().includes(lowercaseQuery)
    )
  );
};
