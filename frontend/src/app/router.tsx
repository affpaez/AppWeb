// src/router/router.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WelcomeAnimation } from '../features/auth/pages/WelcomeAnimation';
import { LoginPage } from '../features/auth/pages/LoginPage';
import { DashboardPage } from '../features/dashboard/pages/DashboardPage';
import { ProductsPage } from '../features/products/pages/ProductsPage';
import { SalesPage } from '../features/sales/pages/SalesPage';
import { ReportsPage } from '../features/reports/pages/ReportsPage';
import { MainLayout } from '../shared/components/layout/MainLayout';
import { UsersPage } from '../features/gestion/pages/UserPage';
import { AdminRoute } from './AdminRoute';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta de bienvenida con animación */}
        <Route path="/" element={<WelcomeAnimation />} />

        {/* Ruta de login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas protegidas con layout */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/productos" element={<ProductsPage />} />
          <Route path="/ventas" element={<SalesPage />} />
          <Route path="/reportes" element={<ReportsPage />} />
          
          {/* Ruta protegida SOLO para superadmin */}
          <Route
            path="/gestion-usuarios"
            element={
              <AdminRoute>
                <UsersPage />
              </AdminRoute>
            }
          />
        </Route>

        {/* Ruta por defecto */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};