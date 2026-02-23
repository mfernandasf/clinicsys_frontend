// src/components/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import './Dashboard.css';

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const data = await authService.getUserData();
      setUserData(data);
      setLoading(false);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      handleLogout();
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span>CLINICSys</span>
        </div>
        
        <div className="header-actions">
          <div className="user-info">
            <div className="user-avatar">
              {userData?.nome ? userData.nome.charAt(0).toUpperCase() : userData?.email.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <span className="user-name">{userData?.nome || userData?.email}</span>
              <span className="user-type">{userData?.tipo_usuario}</span>
            </div>
          </div>
          <button onClick={handleLogout} className="btn-logout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Sair
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="welcome-section">
          <h1>Bem-vindo, {userData?.nome || 'Usuário'}!</h1>
          <p>Este é o seu painel de controle do ClinicSys</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{background: '#e3f2fd'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#1976d2" strokeWidth="2"/>
                <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#1976d2" strokeWidth="2"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">124</span>
              <span className="stat-label">Pacientes</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{background: '#f3e5f5'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" stroke="#7b1fa2" strokeWidth="2"/>
                <line x1="16" y1="2" x2="16" y2="6" stroke="#7b1fa2" strokeWidth="2"/>
                <line x1="8" y1="2" x2="8" y2="6" stroke="#7b1fa2" strokeWidth="2"/>
                <line x1="3" y1="10" x2="21" y2="10" stroke="#7b1fa2" strokeWidth="2"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">18</span>
              <span className="stat-label">Consultas Hoje</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{background: '#e8f5e9'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="#2e7d32" strokeWidth="2"/>
                <polyline points="22 4 12 14.01 9 11.01" stroke="#2e7d32" strokeWidth="2"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">95%</span>
              <span className="stat-label">Taxa de Conclusão</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{background: '#fff3e0'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#e65100" strokeWidth="2"/>
                <polyline points="12 6 12 12 16 14" stroke="#e65100" strokeWidth="2"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">5</span>
              <span className="stat-label">Pendentes</span>
            </div>
          </div>
        </div>

        <div className="content-grid">
          <div className="card">
            <h2>Informações do Usuário</h2>
            <div className="user-info-list">
              <div className="info-row">
                <span className="info-label">Email:</span>
                <span className="info-value">{userData?.email}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Tipo de Usuário:</span>
                <span className="badge badge-primary">{userData?.tipo_usuario}</span>
              </div>
              {userData?.nome && (
                <div className="info-row">
                  <span className="info-label">Nome:</span>
                  <span className="info-value">{userData.nome}</span>
                </div>
              )}
              {userData?.cpf && (
                <div className="info-row">
                  <span className="info-label">CPF:</span>
                  <span className="info-value">{userData.cpf}</span>
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <h2>Ações Rápidas</h2>
            <div className="quick-actions">
              <button className="action-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" strokeWidth="2"/>
                  <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Nova Consulta
              </button>
              <button className="action-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                  <line x1="19" y1="8" x2="19" y2="14" stroke="currentColor" strokeWidth="2"/>
                  <line x1="22" y1="11" x2="16" y2="11" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Novo Paciente
              </button>
              <button className="action-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Ver Relatórios
              </button>
              <button className="action-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                  <path d="M19.4 15C19.1277 15.6171 18.7583 16.1936 18.3 16.71L19.41 17.82C19.7834 18.1935 19.993 18.6982 19.993 19.225C19.993 19.7518 19.7834 20.2565 19.41 20.63C19.0365 21.0034 18.5318 21.213 18.005 21.213C17.4782 21.213 16.9735 21.0034 16.6 20.63L15.49 19.52C14.9736 19.9783 14.3971 20.3477 13.78 20.62" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Configurações
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;