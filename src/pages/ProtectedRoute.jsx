// src/components/ProtectedRoute.jsx
import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import authService from '../services/authService';

const ProtectedRoute = ({ children, allowedUserTypes = [] }) => {
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const location = useLocation();

  useEffect(() => {
    checkAuthorization();
  }, []);

  const checkAuthorization = async () => {
    try {
      if (!authService.isAuthenticated()) {
        setIsAuthorized(false);
        setLoading(false);
        return;
      }

      const userData = await authService.getUserData();
      
      if (allowedUserTypes.length === 0) {
        setIsAuthorized(true);
      } else {
        setIsAuthorized(allowedUserTypes.includes(userData.tipo_usuario));
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Erro na autorização:', error);
      authService.logout();
      setIsAuthorized(false);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '16px',
        color: '#666'
      }}>
        Carregando...
      </div>
    );
  }

  if (!isAuthorized) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
