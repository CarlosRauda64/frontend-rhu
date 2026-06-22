import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  LoginPage,
  DashboardPage,
  UsuariosPage,
  EmpleadosListPage,
  EmpleadoCreatePage,
  EmpleadoEditPage,
  EmpleadoDetailPage,
  PlanillasPage,
  PlanillaDetailPage,
  BoletaPage,
  ParametrosPage,
  AusenciasPage,
} from './features/index.js'
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { isAuthenticated } from './features/Auth/services/authService.js';

function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/usuarios"
          element={
            <ProtectedRoute>
              <UsuariosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/empleados"
          element={
            <ProtectedRoute>
              <EmpleadosListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/empleados/nuevo"
          element={
            <ProtectedRoute>
              <EmpleadoCreatePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/empleados/:id"
          element={
            <ProtectedRoute>
              <EmpleadoDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/empleados/:id/editar"
          element={
            <ProtectedRoute>
              <EmpleadoEditPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/planillas"
          element={
            <ProtectedRoute>
              <PlanillasPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/planillas/:id"
          element={
            <ProtectedRoute>
              <PlanillaDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/planillas/:planillaId/empleados/:empleadoId/boleta"
          element={
            <ProtectedRoute>
              <BoletaPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ausencias"
          element={
            <ProtectedRoute>
              <AusenciasPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parametros"
          element={
            <ProtectedRoute>
              <ParametrosPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
