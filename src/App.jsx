// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import authService from './services/authService';

// Componentes de Dashboard - Substitua pelos seus componentes reais
const AdminDashboard = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>Dashboard do Administrador</h1>
    <button onClick={() => { authService.logout(); window.location.href = '/login'; }}>
      Sair
    </button>
  </div>
);

const MedicoDashboard = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>Dashboard do Médico</h1>
    <button onClick={() => { authService.logout(); window.location.href = '/login'; }}>
      Sair
    </button>
  </div>
);

const PacienteDashboard = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>Dashboard do Paciente</h1>
    <button onClick={() => { authService.logout(); window.location.href = '/login'; }}>
      Sair
    </button>
  </div>
);

const RecepcionistaDashboard = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>Dashboard da Recepcionista</h1>
    <button onClick={() => { authService.logout(); window.location.href = '/login'; }}>
      Sair
    </button>
  </div>
);

const Dashboard = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>Dashboard Geral</h1>
    <button onClick={() => { authService.logout(); window.location.href = '/login'; }}>
      Sair
    </button>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Rota pública - Login */}
        <Route 
          path="/login" 
          element={
            authService.isAuthenticated() ? 
              <Navigate to="/dashboard" replace /> : 
              <Login />
          } 
        />

        {/* Rotas protegidas por tipo de usuário */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute allowedUserTypes={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/medico/dashboard" 
          element={
            <ProtectedRoute allowedUserTypes={['medico']}>
              <MedicoDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/paciente/dashboard" 
          element={
            <ProtectedRoute allowedUserTypes={['paciente']}>
              <PacienteDashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/recepcionista/dashboard" 
          element={
            <ProtectedRoute allowedUserTypes={['recepcionista']}>
              <RecepcionistaDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Rota protegida geral (qualquer usuário autenticado) */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        {/* Rota raiz */}
        <Route 
          path="/" 
          element={
            <Navigate to={authService.isAuthenticated() ? "/dashboard" : "/login"} replace />
          } 
        />

        {/* Rota 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
