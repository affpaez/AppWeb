// src/features/reports/types/index.ts

export interface LowStockProduct {
    id: number;
    codigo: string;
    nombre: string;
    stock: number;
    categoria: string;
  }
  
  export interface TopSellingProduct {
    id: number;
    nombre: string;
    codigo: string;
    totalVendido: number;
    categoria: string;
  }
  
  export interface BalanceResumen {
    fechaInicio: string;
    fechaFin: string;
    totalVentas: number;
    totalCosto: number;
    ganancia: number;
    cantidadVentas: number;
  }
  
  export interface DetalleDiario {
    fecha: string;
    totalVentas: number;
  }
  
  export interface BalanceReport {
    resumen: BalanceResumen;
    detalleDiario: DetalleDiario[];
  }
  
  export interface DateRange {
    fechaInicio: string;
    fechaFin: string;
  }